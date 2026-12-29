terraform {
  required_version = "~> 1.13"

  required_providers {
    cloudflare = {
      source  = "cloudflare/cloudflare"
      version = "5.29.0"
    }
  }

  # An R2 bucket, reached through its S3 API. Bucket and endpoint are private: tofu.sh passes them in.
  backend "s3" {
    key          = "agentic-101/terraform.tfstate"
    region       = "auto"
    use_lockfile = true

    # R2 speaks S3 but is not AWS.
    use_path_style              = true
    skip_credentials_validation = true
    skip_metadata_api_check     = true
    skip_region_validation      = true
    skip_requesting_account_id  = true
    skip_s3_checksum            = true
  }

  encryption {
    key_provider "pbkdf2" "state" {
      passphrase = var.state_passphrase
    }
    method "aes_gcm" "state" {
      keys = key_provider.pbkdf2.state
    }
    state {
      method   = method.aes_gcm.state
      enforced = true
    }
    plan {
      method   = method.aes_gcm.state
      enforced = true
    }
  }
}

# Reads CLOUDFLARE_API_TOKEN: zone, DNS, redirect and analytics.
provider "cloudflare" {}

# Connects addresses to the Worker. It may have a token of its own, so that no single token can do everything.
provider "cloudflare" {
  alias     = "workers"
  api_token = var.workers_token
}
