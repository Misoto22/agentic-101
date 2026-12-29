variable "state_passphrase" {
  description = "Encrypts state and plan files."
  type        = string
  sensitive   = true
}

variable "account_id" {
  description = "The Cloudflare account that holds the zone and the Worker."
  type        = string
}

variable "workers_token" {
  description = "Token that may edit Workers. Without it, CLOUDFLARE_API_TOKEN is used for them too."
  type        = string
  sensitive   = true
  default     = null
}

variable "domain" {
  description = "The address of the site. It must be a zone in the account."
  type        = string
  default     = "agentic101.org"
}

variable "search_verification" {
  description = "TXT values that prove ownership to search engines, such as google-site-verification=... They are public once set."
  type        = set(string)
  default     = []
}
