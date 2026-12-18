# VTAB SEO Intelligence — independent Google sign-in

## Scope and status

Standalone, private path on the existing website, with no Supabase dependency or changes to the old admin application. Reuses the earlier SEO dashboard: bounded public HTTP audit (homepage, sitemap, robots, redirects, priority service pages, metadata and sampled links), dated Search Console reports, 7/28/90 day comparisons, URL Inspection, optional GA4, PageSpeed, public GitHub issue status, export and weekly audit history. Website and DNS are unchanged by the application. No fabricated private metrics.

The OAuth adapter validates signed Google ID tokens (RS256, issuer, audience, expiry, nonce, verified email and optional explicit subject), checks a single allowed Gmail account, verifies access to `sc-domain:vtabsquare.com`, and uses opaque, revocable in-memory sessions. State and PKCE protect authorization-code exchange. Search Console read-only scope is required for private data; GA4 scope is requested only if its specific property is configured. Tokens are held on the server, not in browser storage, and no refresh token is persisted. Logout revokes the local session, not the Google account. Restart or token expiry requires fresh sign-in. Tests mock Google and do not establish real credentials or verify the live property.

Run locally with Node 20+ (no npm install required):

```bash
node --check seo-google-standalone/server.mjs
node --check seo-google-standalone/worker.mjs
node --test seo-google-standalone/server.test.mjs
```

## One-time Google Cloud setup (owner action)

1. Sign in to a Google account with access to the Search Console domain property `sc-domain:vtabsquare.com`. Verify the account is `vtabsquare@gmail.com`. If not, the property owner must grant that account appropriate access, or explicitly change the allowlist.
2. Create/select a dedicated Google Cloud project, for example **VTAB SEO Intelligence**. Enable the Google Search Console API. Optional: enable Google Analytics Data API if reporting GA4.
3. In **Google Auth Platform** configure branding (VTAB SEO Intelligence, company support email), Audience (External, Testing for a Gmail account), and Data Access: `openid`, email, Search Console `https://www.googleapis.com/auth/webmasters.readonly`. Add `vtabsquare@gmail.com` as a test user. Optional GA4 scope: `https://www.googleapis.com/auth/analytics.readonly`. Complete any required Google consent/verification process before production use.
4. Create a **Web application** OAuth client. Exact authorized redirect URI:

   ```
   https://www.vtabsquare.com/seo-intelligence/auth/callback
   ```

   No JavaScript origin is required for this server-side redirect flow. Configure only the actual deployed HTTPS origin/URI; for staging use a separate OAuth client/explicit staging redirect URI.
5. Copy the client ID and secret directly into the restricted server environment file. Never share a secret or OAuth authorization URL/code in chat, commit a credential, or upload it to the website document root. No Supabase or Google password required.

## Staging / deployment plan (separate approval)

**Do not modify production or DNS to stage.** The droplet previously showed 93% disk usage; check space, memory, port 8073, and the latest current Nginx configuration first. No dependencies need installing. Review the dedicated branch and keep it unmerged until approved. Copy only `server.mjs` and `worker.mjs` to an isolated directory, e.g. `/opt/vtab-seo-google`; test from a temporary loopback instance before external exposure. Do not change the existing admin deployment, database, or other services.

Once explicitly approved, configure a dedicated non-login Unix user, read-only app files and an environment file e.g. `/etc/vtab-seo-google.env` (root-owned, mode 0600). Use the template to set exact origin, authorized account, client ID and client secret. Supply optional GA4 property ID only after identifying the website's specific property. Secrets should be entered securely in the terminal with hidden input or a protected editor; do not print values. Confirm port is unused, then start a dedicated service such as:

```ini
[Unit]
Description=VTAB SEO Intelligence (Google sign-in)
After=network-online.target
Wants=network-online.target

[Service]
Type=simple
User=vtab-seo-google
WorkingDirectory=/opt/vtab-seo-google
EnvironmentFile=/etc/vtab-seo-google.env
ExecStart=/usr/bin/node server.mjs
Restart=on-failure
NoNewPrivileges=true
PrivateTmp=true
ProtectSystem=strict
ProtectHome=true
UMask=0077
MemoryMax=220M

[Install]
WantedBy=multi-user.target
```

Use the verified absolute Node executable, a dedicated service account, and an unused loopback port. Confirm `curl -fsS http://127.0.0.1:8073/seo-intelligence/health` and unauthenticated API 401. **Never open the port to the internet.**

Back up the actual existing vtabsquare.com Nginx config and sketch a rollback before editing. Add only to the confirmed www HTTPS virtual host, after review, without touching other locations or DNS:

```nginx
location = /seo-intelligence {
    return 308 /seo-intelligence/;
}
location ^~ /seo-intelligence/ {
    proxy_pass http://127.0.0.1:8073;
    proxy_http_version 1.1;
    proxy_set_header Host $host;
    proxy_set_header X-Forwarded-Proto $scheme;
    proxy_read_timeout 90s;
    client_max_body_size 24k;
    access_log off;
    add_header X-Robots-Tag "noindex, nofollow, noarchive" always;
}
```

Disable access logging for this private route so OAuth callback query parameters and private activity are not logged. Do not enable debug logging. Run `nginx -t`, then graceful reload only after approval. Test existing homepage, sitemap, robots, public enquiry UI without submitting a fake lead, and canonical redirects before and after. Test direct dashboard, Google sign-in, exact authorized email, rejection of another account, real domain property access, live date range, inspection, logout and anonymous 401. If Google permission is unavailable, private metrics must remain unavailable. Keep the route out of the public sitemap.

Rollback: first restore the prior backed-up Nginx config (or remove only the added two locations), validate and gracefully reload; stop and disable only the new SEO service. Leave existing website and admin files untouched. No DNS changes.

## Limitations and security

- No authenticated production session, Google credentials or production OAuth result was exercised by the tests. The user must authorize access in Google and explicitly approve deployment. URL inspection reports monitored URLs only; the Search Console API does not supply Google's aggregate indexed-page count. GA4 needs its own configured property and permission. Private GitHub issue statuses cannot be retrieved from the public API without an additional authorization integration.
- Current weekly reports are generated on demand. Public technical-audit snapshots are stored only in the browser; private data is kept in memory. No unattended recurring jobs or backend database are implemented in this variant. Sessions normally last up to an hour.
- A private path on a public website shares its origin; cookies are path-scoped but do not isolate against compromised same-origin scripts. Do not expose this on an untrusted public frontend; a separate existing protected subdomain/origin offers stronger isolation if needed. Review public scripts and CSP before approving the same-origin route.
- No user data is exposed in the health endpoint. Application CSP forbids framing and authorizes only the dashboard's own hashed scripts. Public crawler is intentionally limited; it excludes the private SEO route. OAuth credentials stay server-side.
