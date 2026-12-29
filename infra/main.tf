data "cloudflare_zone" "site" {
  filter = { name = var.domain }
}

locals {
  zone_id = data.cloudflare_zone.site.zone_id
}

# The Worker itself, with the site's files, is deployed by wrangler (wrangler.jsonc).
# Cloudflare adds the DNS record and the certificate for its address.
resource "cloudflare_workers_custom_domain" "site" {
  provider = cloudflare.workers

  account_id = var.account_id
  zone_id    = local.zone_id
  hostname   = var.domain
  service    = "agentic-101"
}

# One address per page: www answers with a permanent redirect, before any Worker runs.
# The record only has to exist and be proxied. 100:: is the address reserved for "nowhere".
resource "cloudflare_dns_record" "www" {
  zone_id = local.zone_id
  name    = "www.${var.domain}"
  type    = "AAAA"
  content = "100::"
  proxied = true
  ttl     = 1
}

resource "cloudflare_ruleset" "redirects" {
  zone_id = local.zone_id
  name    = "Redirects"
  kind    = "zone"
  phase   = "http_request_dynamic_redirect"

  rules = [{
    ref         = "www_to_apex"
    description = "www to the address without it"
    expression  = "(http.host eq \"www.${var.domain}\")"
    action      = "redirect"
    action_parameters = {
      from_value = {
        status_code           = 301
        preserve_query_string = true
        target_url            = { expression = "concat(\"https://${var.domain}\", http.request.uri.path)" }
      }
    }
  }]
}

resource "cloudflare_dns_record" "verification" {
  for_each = var.search_verification

  zone_id = local.zone_id
  name    = var.domain
  type    = "TXT"
  content = "\"${each.key}\""
  ttl     = 1
}

# Nobody sends mail from this domain, so receivers may refuse any that claims to.
resource "cloudflare_dns_record" "no_mail" {
  for_each = {
    (var.domain)           = "v=spf1 -all"
    "_dmarc.${var.domain}" = "v=DMARC1; p=reject; sp=reject; adkim=s; aspf=s"
  }

  zone_id = local.zone_id
  name    = each.key
  type    = "TXT"
  content = "\"${each.value}\""
  ttl     = 1
}

resource "cloudflare_zone_dnssec" "site" {
  zone_id = local.zone_id
  status  = "active"
}

# Transport: the newest protocols, and fewer round trips before the first byte.
resource "cloudflare_zone_setting" "site" {
  for_each = {
    ssl                      = "strict"
    always_use_https         = "on"
    automatic_https_rewrites = "on"
    min_tls_version          = "1.2"
    tls_1_3                  = "zrt"
    http3                    = "on"
    "0rtt"                   = "on"
    early_hints              = "on"
    ipv6                     = "on"
    brotli                   = "on"
    # These rewrite pages and would only slow them down.
    rocket_loader     = "off"
    email_obfuscation = "off"
  }

  zone_id    = local.zone_id
  setting_id = each.key
  value      = each.value
}

# The course wants to be found and quoted by AI assistants, so none of their crawlers is turned away.
resource "cloudflare_bot_management" "site" {
  zone_id                 = local.zone_id
  ai_bots_protection      = "disabled"
  ai_training             = "disabled"
  ai_user                 = "disabled"
  aisearch                = "disabled"
  content_bots_protection = "disabled"
  crawler_protection      = "disabled"
  is_robots_txt_managed   = false
  fight_mode              = false
  # Adds a script to every page that no rule here reads.
  enable_js = false
}

# Visits, countries, referrers and loading times, without cookies. Cloudflare adds the script to the pages.
resource "cloudflare_web_analytics_site" "site" {
  account_id   = var.account_id
  zone_tag     = local.zone_id
  auto_install = true
}
