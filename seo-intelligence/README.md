# VTAB SEO Intelligence — admin integration

## Implemented
- Authenticated **SEO Intelligence** tab in the existing website admin React UI.
- Private Sites launcher works without server changes. The Sites destination requires its own owner sign-in.
- Optional genuine same-origin embedding at `/seo-intelligence/` when the native service is configured and the frontend is built with `VITE_SEO_NATIVE_ENABLED=true`.
- Node 22+ runtime adapter, Supabase Auth validation, exact server-side admin user-ID allowlist, signed short-lived path-scoped HttpOnly SameSite=Strict Secure cookie, cross-origin rejection, loopback bind, no public API keys or passwords. No admin token goes into an iframe or an external Site.
- Same functional SEO dashboard as the standalone app: live bounded crawling, read-only Google Search Console and GA4, URL inspection, PageSpeed, GitHub public issue status, export and browser-local audit history. Google data is unavailable until authorized. No scheduled backend jobs or AI competitor data are configured.

## Before deploying
1. Confirm the live website-admin site's actual origin and document root; this repository is not the public website and the public website's Staff Login currently targets the separate lead dashboard. Do not assume the admin dashboard is hosted at that URL. Confirm which admin host needs the route.
2. Review the PR, install dependencies, and run `npm ci && npm run build` in the admin repository. Node 22+ is required for the adapter; use the Node version required by the frontend's Vite version for the frontend build.
3. Run `node seo-intelligence/server.test.mjs`. These tests use simulated Supabase responses, not production credentials.
4. Verify port 8073 is unused on the chosen DigitalOcean host. No new droplet is needed. Confirm disk/memory capacity and take a backup of the admin build, Nginx config and relevant service files before changing anything.
5. Prepare a separate application directory such as `/opt/vtab-seo-intelligence` (copy the two .mjs implementation files). Create a dedicated non-login OS account and restrict write permissions. Copy `.env.example` into a **server-only** environment file such as `/etc/vtab-seo-intelligence.env` readable by the systemd service; never commit real credentials.
6. Set **SEO_ADMIN_ORIGIN** to the actual HTTPS admin origin, **SUPABASE_URL** and **SUPABASE_ANON_KEY** to its existing project, **SEO_ALLOWED_USER_IDS** to the exact authorized administrator IDs from Supabase. Generate independent 32-byte secrets for **SEO_SESSION_SECRET** and **SEO_VAULT_KEY** with `openssl rand -base64 32`; keep them private and stable. Optionally set the service-account JSON or PageSpeed API key. Prefer dedicated read-only Google permissions. Do not give domain-wide authority.
7. Install the Node server as a dedicated loopback systemd service. Example:

```ini
[Unit]
Description=VTAB SEO Intelligence (native)
After=network-online.target
Wants=network-online.target

[Service]
Type=simple
User=vtab-seo
WorkingDirectory=/opt/vtab-seo-intelligence
EnvironmentFile=/etc/vtab-seo-intelligence.env
ExecStart=/usr/bin/node server.mjs
Restart=on-failure
NoNewPrivileges=true
PrivateTmp=true
ProtectSystem=strict
ProtectHome=true

[Install]
WantedBy=multi-user.target
```

   Adjust the absolute Node binary and user to the verified server setup. Run `systemctl daemon-reload`, start only the new service and check `curl -f http://127.0.0.1:8073/seo-intelligence/health`.
8. Add this location block **only to the confirmed HTTPS admin virtual host**; do not overwrite the existing Nginx config or edit public website DNS.

```nginx
location ^~ /seo-intelligence/ {
    proxy_pass http://127.0.0.1:8073;
    proxy_http_version 1.1;
    proxy_set_header Host $host;
    proxy_set_header X-Forwarded-Proto $scheme;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_read_timeout 60s;
    client_max_body_size 24k;
    add_header X-Robots-Tag "noindex, nofollow" always;
}
```

   No URI suffix on proxy_pass: the service receives the full mounted path. Run `nginx -t` before a graceful reload. Verify existing routes still work. Confirm direct unauthenticated GET `/seo-intelligence/` returns 401 and health returns 200. **Do not expose port 8073** via a firewall rule.
9. Only after the above tests pass, rebuild admin frontend with `VITE_SEO_NATIVE_ENABLED=true` using the existing deployment pipeline; deploy the resulting build to the admin host, not the public website document root. Test administrator sign-in, tab load, blocked non-admin access, logout, audit and Google configuration.
10. Keep the standalone launcher available. If the native service is not configured or fails authorization, the tab offers the separate private workspace without transmitting a token. To roll back, set `VITE_SEO_NATIVE_ENABLED=false`, rebuild / restore the admin site's previous build, then remove only the new Nginx location and stop only the new service. No DNS changes are required.

## Important limitations
The native deployment is opt-in and requires verified SSH/server access plus exact Supabase user ID configuration. It does not automatically migrate encrypted connections or browser-local history from the separately hosted Site. Reconnect Google in the native origin after deployment. Google Search Console aggregated index counts are not exposed by the API; only inspected URLs can be counted. Google credentials, actual admin authorization and production behavior must be verified end-to-end after installation. Do not submit actual lead enquiries during technical checks.
