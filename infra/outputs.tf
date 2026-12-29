output "url" {
  value = "https://${cloudflare_workers_custom_domain.site.hostname}"
}
