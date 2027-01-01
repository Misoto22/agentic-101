# Identity

Choose the name before the build; complete the identifiers with the architecture. Renaming later is expensive: it can mean
a new App Store app, a new Google Cloud project, a second domain and a search change of address.

The name itself is chosen with **product-idea**. A name is ready when the domain is bought, the handles and any
package name are reserved, and the App Store record exists (apps): only creating that record proves the store name.

## Permanent identifiers

Choose these once; each is hard or impossible to change later.

- Bundle ID and Android package: the reversed domain, the same on both (`app.<name>`).
- Google Cloud project id.
- Passkey relying party id: the canonical site host.
- R2 bucket names: the location is fixed the first time a name is created.
- URL scheme and link paths, such as `/join/<code>`: printed codes and sent links live for years.
- Canonical host: the bare domain, with `www` redirecting to it.

## `product.json`

One file owns every public fact. Code, OpenTofu, fastlane and store text read it or are checked against it. It holds
identifiers only, never a secret.

```json
{
  "name": "",
  "tagline": "",
  "positioning": "",
  "surfaces": ["web", "app", "service", "package"],
  "platforms": ["ios", "ipados", "watchos", "tvos", "macos", "visionos", "android", "wearos", "androidtv"],
  "audience": "public | private",
  "locales": ["en", "zh-Hans"],
  "defaultLocale": "en",
  "site": { "domain": "", "origin": "https://", "apiOrigin": "https://api." },
  "paths": { "privacy": "/privacy", "terms": "/terms", "support": "/support" },
  "mail": { "support": "support@", "privacy": "privacy@", "security": "security@", "social": "social@" },
  "profiles": { "github": "", "x": "", "instagram": "" },
  "apple": { "teamId": "", "bundleId": "", "appGroup": "", "appStoreId": "" },
  "google": { "androidPackage": "", "projectId": "", "signingCertSha256": [] },
  "cloudflare": { "accountId": "", "zoneId": "", "resourcePrefix": "" }
}
```

Keep only the surfaces and platforms chosen, and drop blocks that do not apply. Leave a field empty until it is real. Never invent an id.
The chosen domain goes in before it is bought, because canonical addresses need it; `docs/launch.md` then says it is not bought yet.
