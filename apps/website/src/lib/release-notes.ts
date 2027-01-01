import zhCN from './release-notes.zh-CN'
import zhTW from './release-notes.zh-TW'

export interface ReleaseNote {
  version: string
  publishedAt: string
  title: string
  summary: string
  kind: 'major' | 'minor' | 'patch'
  githubUrl: string
  compareUrl?: string
  highlights: string[]
  transition?: string
}

export interface ReleaseNoteTranslation {
  title: string
  summary: string
  highlights: string[]
  transition?: string
}

export const releaseNotes: ReleaseNote[] = [
  {
    version: 'v0.13.0',
    publishedAt: '2026-12-29T16:41:15Z',
    title: 'Clients that sign in with a certificate, and roles that follow your identity provider',
    summary:
      'FerrisKey 0.13.0 adds mutual TLS: a client can authenticate with a certificate, and an access token can be bound to it. A login through an external identity provider can now set roles, groups and attributes from the claims of that provider. The release also fixes nine security issues, so read the upgrade notes first if you delegate administration rights.',
    kind: 'major',
    githubUrl: 'https://github.com/ferriskey/ferriskey/releases/tag/v0.13.0',
    compareUrl: 'https://github.com/ferriskey/ferriskey/compare/v0.12.0...v0.13.0',
    highlights: [
      'Authenticates clients with a certificate (RFC 8705), either self-signed or issued by a certificate authority of the realm, with CRL and OCSP revocation checks. Access tokens can be bound to the certificate, and a realm can require certificates from all its confidential clients. The settings are in the console and in the Helm chart.',
      'Adds mappers to identity providers: a login through a provider sets roles, organization groups, user attributes and names from its claims, once or at every login.',
      'Fixes nine security issues. Five are rated high: GHSA-38xv-qq5f-vjx9, GHSA-8rr8-cchv-m6vv, GHSA-9m22-3q7g-6m4r, GHSA-m92q-wgrc-4pfv and GHSA-287c-4fhq-3xq5. Two are medium: GHSA-67x3-q9vp-932h and GHSA-87v7-x7jx-mrh5. Two are low: GHSA-cfv7-57h5-mp2w and GHSA-rvr2-4w2p-2f84.',
      'Creates a client with the id, the service account id and the secret it already has, so an application can move to FerrisKey without a configuration change.',
      'Sends magic link and password reset emails outside the request, and keeps the waiting ones across a restart.',
      'Limits a request to 60 seconds and an SQL statement to 30 seconds by default, builds the OIDC issuer from SERVER_PUBLIC_URL when it is set, and no longer queries the database in the liveness probe.',
    ],
    transition:
      'You can upgrade directly from 0.10, 0.11 or 0.12. Back up the database first: this release ships 13 migrations from 0.11 and 0.12, and more from 0.10. Accounts with a one-time code now answer it after a login through an identity provider, email verification links sent before the upgrade stop working, and some calls of delegated administrators now answer 403.',
  },
  {
    version: 'v0.12.1',
    publishedAt: '2026-12-05T22:33:00Z',
    title: 'One-time codes and magic links that work again on custom login pages',
    summary:
      'A patch on top of 0.12.0 for realms that use a custom portal theme. On those realms, the submit button of the one-time code page and of the magic link page did nothing, so a user with TOTP or a magic link could not finish signing in. No database migration and no configuration change.',
    kind: 'patch',
    githubUrl: 'https://github.com/ferriskey/ferriskey/releases/tag/v0.12.1',
    compareUrl: 'https://github.com/ferriskey/ferriskey/compare/v0.12.0...v0.12.1',
    highlights: [
      'Runs the one-time code challenge from a custom totp page, the same way the default page does: a wrong code shows its error and a valid code signs the user in.',
      'Verifies a magic link from a custom magic_link_verify page: an invalid or expired link shows its error on the page, and the button retries the verification.',
      'The Helm chart is published as ferriskey 0.12.1.',
    ],
    transition:
      'Patch release on top of 0.12.0: no database migration and no configuration change. Realms that keep the default login pages were not affected.',
  },
  {
    version: 'v0.12.0',
    publishedAt: '2026-12-05T00:29:20Z',
    title: 'Login pages that follow dark mode and carry your brand, and a permission that only deletes users',
    summary:
      'FerrisKey 0.12.0 is about the login page your users see. A portal theme can hold a second palette that follows the visitor\'s dark mode, a new brand panel block puts a logo, a heading, a few points and links next to the form, and the login and register fields work better with screen readers and password managers. On the admin side, a new delete_users permission removes accounts without the right to create or edit them.',
    kind: 'major',
    githubUrl: 'https://github.com/ferriskey/ferriskey/releases/tag/v0.12.0',
    compareUrl: 'https://github.com/ferriskey/ferriskey/compare/v0.11.0...v0.12.0',
    highlights: [
      'Adds an optional dark palette to portal themes. The login portal switches to it when the visitor\'s system is in dark mode, and back without a reload. The theme editor gains a Palette panel that creates the dark palette from the light colours and previews either one. Themes saved before 0.12 keep a single palette and render as they did.',
      'Adds a brand panel block to the portal builder: an optional logo, a heading, up to 6 points and up to 4 links, placed before, after or above the form. The server checks every panel when a page or a layout is saved: the logo is an image of at most 128 KiB with an alt text, and a link is https or a path on the same site.',
      'Makes the login and register fields more accessible: labels reach a 4.5:1 contrast, a failed sign-in is linked to its fields for screen readers, and the password reveal button has a 44 px target. Password managers get the right hints, so they offer a generated password on the register and reset-password pages.',
      'Adds a delete_users permission for jobs that only remove accounts. It deletes users one by one or in bulk, without the right to create, edit or list them, and it cannot remove a second factor. The role editor and the Rust client know it.',
      'Keeps the email_verified claim of an identity provider on a brokered login when it only comes through userinfo, logs every successful refresh token grant, puts the identity provider buttons inside the default sign-in card, and stops two deployments that share a database from emptying each other\'s token caches.',
      'The Kubernetes operator leaves this repository for ferriskey/operator, where it starts again from a new codebase. The ferriskey Helm chart, the API and the web app images are published as before.',
    ],
    transition:
      'After two releases about protocols and running a realm, 0.12 looks at the page people actually see. No database migration and no configuration change: upgrading from 0.11.0 is a matter of changing the image tag or the chart version.',
  },
  {
    version: 'v0.11.0',
    publishedAt: '2026-12-02T03:14:34Z',
    title: 'Keys and secrets that rotate, a realm that moves between instances, and an account chooser',
    summary:
      'FerrisKey 0.11.0 is about running a realm over time. Signing keys and client secrets rotate without cutting off the tokens and clients already out there, a whole realm can be exported and imported on another instance with its ids and keys, and clients can authenticate with a signed JWT and push their authorization requests. On the login page, a browser now remembers the accounts signed in on it.',
    kind: 'major',
    githubUrl: 'https://github.com/ferriskey/ferriskey/releases/tag/v0.11.0',
    compareUrl: 'https://github.com/ferriskey/ferriskey/compare/v0.10.0...v0.11.0',
    highlights: [
      'Rotates and revokes the signing keys of a realm: a rotation creates a new active key and keeps the previous one published in the JWKS until its retire date, so tokens signed before the rotation keep validating. A client secret rotates the same way, with a grace period of up to 30 days during which the previous secret still authenticates, and can be revoked earlier.',
      'Authenticates clients with private_key_jwt and client_secret_jwt, from an inline key set or a jwks_uri, adds pushed authorization requests (RFC 9126) with a per-client switch that makes them mandatory, and asserts the acr and amr claims while honouring acr_values.',
      'Exports a whole realm to one encrypted file and imports it on another instance with every id kept: user ids, clients, roles, signing keys and their kid, sessions and refresh tokens. Tokens issued before the move keep validating and refresh tokens keep refreshing. The file is protected by a passphrase, and its format is documented so other tools can read it.',
      'Seals client secrets, identity provider secrets, LDAP bind passwords and webhook secrets in the database when SECRETS_ENCRYPTION_KEYS is set, next to the signing keys, TOTP seeds and SMTP passwords sealed since 0.10.',
      'Adds an account chooser to the login flow: a browser keeps the accounts signed in on it, prompt=select_account, prompt=create and login_hint are honoured on the authorize endpoint, and the chooser is a themeable portal page. Users can list their own sessions and revoke one, or all the others. The default authentication pages are restyled and the portal gains a French locale.',
      'Carries every fix of the 0.10.1, 0.10.2 and 0.10.3 patch releases, forwards every property of an AuthZEN request to the policies, and lets a realm schema extend the agent types.',
    ],
    transition:
      'Where 0.10 opened FerrisKey to new callers, 0.11 looks at what happens after the first deployment: keys and secrets that have to change, a realm that has to move, and clients that should prove who they are with more than a shared secret. This release ships database migrations, which run at startup.',
  },
  {
    version: 'v0.10.3',
    publishedAt: '2026-11-30T12:57:10Z',
    title: 'Account lockout that holds on every login step, and a stricter authentication portal',
    summary:
      'A security patch on top of 0.10.2. An account lockout now applies to the very next attempt on the OTP step and on reauthentication, and the authentication portal refuses theme values that could leave their CSS rule. No database migration and no configuration change.',
    kind: 'patch',
    githubUrl: 'https://github.com/ferriskey/ferriskey/releases/tag/v0.10.3',
    compareUrl: 'https://github.com/ferriskey/ferriskey/compare/v0.10.2...v0.10.3',
    highlights: [
      'Enforces the account lockout on the OTP step of the login (GHSA-6rrv-6jqc-x2px, high) and on users/me/reauthenticate (GHSA-8pcj-7r68-hcpr, medium): a lock reached there refuses the next code at once, where it used to hold only after the configuration cache expired.',
      'Hardens the authentication portal (GHSA-6764-7226-gjxj, medium): a theme or layout whose node ids or style values could leave their CSS rule is refused on save, the token endpoint answers a locked account like a wrong password, and the authentication forms post their fields.',
      'Updates cookie, lettre, url and ammonia to clear the RustSec advisories open against them.',
      'Serves portal page requirements without a token, resolves the verified email of a GitHub login from /user/emails, answers 400 on a wrong TOTP code, and keeps the application sign-in across the authentication pages and after email verification.',
      'The Helm chart is published as ferriskey 0.10.3.',
    ],
    transition:
      'Patch release on top of 0.10.2: no database migration and no configuration change. Two answers change: the password grant on a locked account now answers like a wrong password, and saving a theme with an unsafe node id or style value is refused with a 422.',
  },
  {
    version: 'v0.10.2',
    publishedAt: '2026-11-04T01:39:27Z',
    title: 'A security follow-up on secrets and identity links, and a provider login that keeps its PKCE challenge',
    summary:
      'A patch on top of 0.10.1 that finishes the permission checks started in 0.10.1 for two more admin actions, and fixes a login through an external identity provider that lost its PKCE challenge. No database migration and no configuration change.',
    kind: 'patch',
    githubUrl: 'https://github.com/ferriskey/ferriskey/releases/tag/v0.10.2',
    compareUrl: 'https://github.com/ferriskey/ferriskey/compare/v0.10.1...v0.10.2',
    highlights: [
      "Bounds the secret reveal and the link removal by the target's permissions: an admin can no longer reveal the secret of a client, or remove the identity provider links of a user, when that client's service account or that user holds permissions the admin does not hold.",
      'Resumes the cookie session on provider login so that the PKCE challenge is kept through the round trip to the external identity provider.',
      'The Helm chart is published as ferriskey 0.10.2.',
    ],
    transition:
      'Patch release on top of 0.10.1: no database migration and no configuration change, so an upgrade is a straight image and chart bump.',
  },
  {
    version: 'v0.10.1',
    publishedAt: '2026-10-31T03:07:23Z',
    title: 'A privilege escalation fix, passkeys that satisfy OTP, and a cheaper token path',
    summary:
      'A patch for the 0.10 line that fixes a high-severity privilege escalation (GHSA-rpr6-r33g-3fqr): a realm admin holding only manage_users could reset the password of an account holding more, such as a manage_realm admin, and take the realm. It also lets a passkey login answer the OTP challenge and brings the token and session performance work merged after 0.10.0.',
    kind: 'patch',
    githubUrl: 'https://github.com/ferriskey/ferriskey/releases/tag/v0.10.1',
    compareUrl: 'https://github.com/ferriskey/ferriskey/compare/v0.10.0...v0.10.1',
    highlights: [
      'Bounds every change to an account by the permissions of the caller: resetting a password, importing or deleting a credential, updating a profile, deleting a user, removing a role, editing attributes and unlocking an account are refused when the target holds a permission the caller does not, unless the caller holds manage_realm. Role assignment already followed this rule. Exploiting the issue required an admin role in the same realm.',
      'Lets a passkey login answer the OTP challenge, so a user with both a passkey and TOTP is no longer stuck at the second step.',
      'Verifies the token signature before loading its user, and reports a token inactive at introspection once the session it names has ended.',
      'Makes the refresh grant cheaper and stops storing every issued access token, keeps live sessions and unrevoked tokens in memory between requests, builds the realm JWKS once, keeps the parsed RSA key pair, and ships a smaller default database pool with bounded config caches.',
      'Uses the full email as username at registration and shows register errors on portal pages. This release ships database migrations, which run at startup.',
    ],
    transition:
      'Every commit merged on main since 0.10.0, cherry-picked onto the 0.10 line, so deployments get the security fix and the performance work without waiting for 0.11.',
  },
  {
    version: 'v0.10.0',
    publishedAt: '2026-10-27T15:52:20Z',
    title: 'Authorization server for MCP, tenant authorization with Cedar, and a hardened login path',
    summary:
      'FerrisKey 0.10.0 lets a realm act as the authorization server of an MCP server and adds tenant authorization rules evaluated with Cedar behind an AuthZEN endpoint. Most of the cycle went into the login path itself: an OIDC audit ended in around forty fixes, secrets are sealed at rest, and the token endpoint runs far fewer SQL statements per grant.',
    kind: 'major',
    githubUrl: 'https://github.com/ferriskey/ferriskey/releases/tag/v0.10.0',
    compareUrl: 'https://github.com/ferriskey/ferriskey/compare/v0.9.0...v0.10.0',
    highlights: [
      'Makes a realm the authorization server of an MCP server: RFC 8414 metadata, the iss authorization response parameter (RFC 9207), resource indicators (RFC 8707), Client ID Metadata Documents and Dynamic Client Registration (RFC 7591), so an MCP client discovers the realm, registers itself and signs the user in with no client created by hand. Both registration modes are realm toggles, off by default.',
      'Adds tenant authorization: a realm stores its own rules, validates and evaluates them with Cedar, loads the facts of a principal from PostgreSQL, and answers its applications over an AuthZEN 1.0 evaluation endpoint called by a service account. The endpoint is disabled by default.',
      'Lands around forty security and protocol fixes from an OIDC audit whose findings were first written as failing tests: atomic code redemption with revocation on replay, PKCE required on new clients, one client authentication method on every endpoint with throttling of failed attempts, management API routes that accept only tokens issued for them, brokered logins linked by email only to a verified account, and consent, maintenance mode and lockout applied to every way a login completes.',
      'Seals realm signing keys, TOTP seeds and SMTP passwords with AES-256-GCM when SECRETS_ENCRYPTION_KEYS is set, with key rotation and a sweep at startup that seals the values still stored in clear. The console keeps its tokens per tab under a content security policy, and email templates are sanitized on the server.',
      'Cuts the work of a login: realms, clients, scopes and mappers are served from memory between requests, audit and Compass writes are batched, a browser login goes from 79 to 51 SQL statements, and client_credentials tokens are issued without a database round trip. The Argon2 cost becomes a setting, and every listing of the API is paginated with one shared contract.',
    ],
    transition:
      'Where 0.9 put the realm boundary under the compiler, 0.10 opens FerrisKey to two new callers, MCP clients and the policy enforcement points of tenant applications, and spends the rest of the cycle making the login path both stricter and cheaper.',
  },
  {
    version: 'v0.9.0',
    publishedAt: '2026-10-03T00:00:00Z',
    title: 'Token exchange, back-channel logout, and realm isolation enforced by the type system',
    summary:
      'FerrisKey 0.9.0 adds RFC 8693 token exchange with delegation policies, OIDC Back-Channel Logout and a consent screen, and carries password hashes over from other systems. Underneath, every repository port now takes a realm scope, which closed a whole class of cross-realm access bugs.',
    kind: 'major',
    githubUrl: 'https://github.com/ferriskey/ferriskey/releases/tag/v0.9.0',
    compareUrl: 'https://github.com/ferriskey/ferriskey/compare/v0.8.0...v0.9.0',
    highlights: [
      'Implements RFC 8693 token exchange for downscoping, targeting another service, and delegation: per-client opt-in, delegation policies with a scope ceiling and separate impersonation and delegation switches, actor tokens, the act claim with chained actors, a console tab to manage policies, and an entry in the discovery document.',
      'Adds OIDC Back-Channel Logout with its console settings, the prompt and max_age parameters, a remember-me setting that now changes the SSO cookie lifetime, an SSO session handed out on the MFA login steps, and a themable consent screen for a client\'s optional scopes.',
      'Makes migrations from other identity systems keep their users: bcrypt password hashes are imported and re-encoded as argon2id on first sign-in, and a user can be created with a caller-supplied id so the sub claim survives. With the CLI, this lets teams import users from Supabase together with their passwords.',
      'Rebuilds webhook delivery on a persisted outbox with retry policies per realm and per webhook, delivery history, manual replay and signing secret regeneration, and translates the console into English and Simplified Chinese with API errors localised from a stable reason code.',
      'Threads the realm through every repository port with a RealmScope type, which turned a series of cross-realm access bugs into compile errors, and fixes around fifteen of them: login sessions, passkeys, roles, credentials, maintenance whitelists and delegated realm-admin roles are now confined to the realm in the URL, and the access token is no longer handed out in a cookie.',
    ],
    transition:
      'Where 0.8 turned inward to build foundations that could be verified, 0.9 spends them: the realm boundary is now checked by the compiler, and the protocol surface grows with token exchange, back-channel logout and consent on top of it.',
  },
  {
    version: 'v0.8.0',
    publishedAt: '2026-09-15T23:02:24Z',
    title: 'SAML 2.0, a rebuilt administration console, and a reworked codebase',
    summary:
      'FerrisKey 0.8.0 adds a complete SAML 2.0 identity provider next to OIDC and rebuilds the entire administration interface, but most of the cycle went into the foundations: the workspace was split from 10 crates into 36 and the test suite grew from 395 to 1245 tests.',
    kind: 'major',
    githubUrl: 'https://github.com/ferriskey/ferriskey/releases/tag/v0.8.0',
    compareUrl: 'https://github.com/ferriskey/ferriskey/compare/v0.7.0...v0.8.0',
    highlights: [
      'Ships a complete SAML 2.0 identity provider alongside OIDC: AuthnRequest parsing, HTTP bindings, exclusive XML canonicalisation, enveloped XML-DSig signatures, a self-signed X509 certificate derived from the realm signing key, and service provider configuration from the console.',
      'Rebuilds the whole administration interface in the FerrisKey style, covering 15 IAM screens and 5 console sections, replaces the two user interfaces that used to coexist, and adds light, dark, and system themes.',
      'Splits the workspace from 10 crates into 36 with explicit boundaries, grows the test suite from 395 to 1245 tests, and wires the integration suites that continuous integration had never actually run.',
      'Anchors SSO on the user session rather than the access token so revoking a session also invalidates its refresh tokens, chains the SeaWatch audit log with hashes to make tampering visible, and lands around twenty security fixes including PKCE, refresh token rotation with reuse detection, account lockout, and signed webhook deliveries.',
    ],
    transition:
      'Where 0.7 pushed outward on protocol coverage and branding, 0.8 turns inward. The release spends as much effort on crate boundaries, tests, and continuous integration as on features, so the surface built up over the previous releases now rests on something that can be verified.',
  },
  {
    version: 'v0.7.2',
    publishedAt: '2026-07-30T21:27:37Z',
    title: 'Realm roles restored in issued tokens on the 0.7 line',
    summary:
      'A patch for the 0.7 line that backports a token assembly fix: realm roles assigned directly to a user were dropped while claims were built, so realm_access.roles came back empty even with the default roles client scope and a realm role mapper in place.',
    kind: 'patch',
    githubUrl: 'https://github.com/ferriskey/ferriskey/releases/tag/v0.7.2',
    compareUrl: 'https://github.com/ferriskey/ferriskey/compare/v0.7.1...v0.7.2',
    highlights: [
      'Backports the claim assembly fix for realm roles assigned directly to a user, which were silently skipped and never reached the realm role mapper.',
      'Restores realm_access.roles for users whose roles come from a direct assignment rather than from a group, which previously required inheriting the role through a group to work at all.',
      'Realigns the workspace, Helm chart, and operator chart versions so the published artifacts stay consistent.',
    ],
    transition:
      'A single backported commit onto the 0.7 line, so deployments that rely on realm roles inside tokens did not have to wait for the 0.8 cycle to land.',
  },
  {
    version: 'v0.7.1',
    publishedAt: '2026-07-03T14:50:01Z',
    title: 'Nginx packaging fix for the 0.7 line',
    summary:
      'A small patch that cherry-picks an Nginx configuration fix into the 0.7 release line so the packaged web application image keeps serving correctly.',
    kind: 'patch',
    githubUrl: 'https://github.com/ferriskey/ferriskey/releases/tag/v0.7.1',
    compareUrl: 'https://github.com/ferriskey/ferriskey/compare/v0.7.0...v0.7.1',
    highlights: [
      'Cherry-picks the Nginx fix into 0.7.1 so the packaged webapp is served correctly in the shipped image.',
      'Bumps workspace, Helm chart, and operator chart versions together to keep artifacts aligned.',
      'Keeps the 0.7 branch production-ready without requiring a larger upgrade.',
    ],
    transition:
      'A narrow follow-up to 0.7.0 that ensures the release ships cleanly in containerized environments.',
  },
  {
    version: 'v0.7.0',
    publishedAt: '2026-06-30T22:07:13Z',
    title: 'Device authorization flow and the portal theming builder',
    summary:
      'FerrisKey 0.7.0 brings the OAuth 2.0 Device Authorization Grant (RFC 8628) end to end and a full portal theming builder, letting teams onboard input-constrained devices and fully brand their login experience.',
    kind: 'major',
    githubUrl: 'https://github.com/ferriskey/ferriskey/releases/tag/v0.7.0',
    compareUrl: 'https://github.com/ferriskey/ferriskey/compare/v0.6.1...v0.7.0',
    highlights: [
      'Implements the complete OAuth 2.0 Device Authorization Flow (RFC 8628): device authorization endpoint, device_code token grant, verification page, and CIAM console configuration.',
      'Ships a portal theming builder with per-page layouts, design tokens, live preview, and an iframe-based editor to fully customize the hosted login portal.',
      'Adds CIAM application management, resume-OAuth-after-password-reset, basic auth support, and several OIDC discovery and nonce compliance fixes.',
    ],
    transition:
      'With operational control settled in 0.6, the 0.7 line turns toward developer-facing protocol coverage and end-user branding, making FerrisKey both more standards-complete and more customizable.',
  },
  {
    version: 'v0.6.1',
    publishedAt: '2026-06-08T17:53:03Z',
    title: 'Authentication flow fixes and passkey configuration polish',
    summary:
      'A patch release for the 0.6 line that bundles a set of authentication-flow fixes across passkey configuration, OTP challenge handling, identity-provider brokering, and redirect URI handling.',
    kind: 'patch',
    githubUrl: 'https://github.com/ferriskey/ferriskey/releases/tag/v0.6.1',
    compareUrl: 'https://github.com/ferriskey/ferriskey/compare/v0.6.0...v0.6.1',
    highlights: [
      'Refines the passkey configuration experience and hardens the OTP challenge flow on the login journey.',
      'Fixes the GitHub identity-provider broker login flow and cleans up redirect URI handling.',
      'Smooths the login and post-authentication callback path across the frontend.',
    ],
    transition:
      "Right after 0.6.0's operational features, this patch tightens the day-to-day authentication experience before the larger 0.7 work.",
  },
  {
    version: 'v0.6.0',
    publishedAt: '2026-05-06T00:00:00Z',
    title: 'Maintenance mode, user attributes, and OpenTelemetry tracing',
    summary:
      'FerrisKey 0.6.0 introduces two major platform capabilities, a built-in maintenance mode and extensible user attributes, alongside full OpenTelemetry tracing support for production observability.',
    kind: 'major',
    githubUrl: 'https://github.com/ferriskey/ferriskey/releases/tag/v0.6.0',
    highlights: [
      'Ships a first-class maintenance mode across the full stack, letting administrators halt user-facing operations gracefully during upgrades or incidents while retaining admin access.',
      'Adds user attributes support so realms can store arbitrary key-value metadata on users and propagate them into tokens via protocol mappers.',
      'Integrates OpenTelemetry tracing and an OTLP log bridge, so traces and logs land in observability stacks such as Grafana Tempo and Jaeger without extra glue.',
    ],
    transition:
      'Building on the passwordless and multi-tenant foundations of 0.5.0, this release shifts focus to operational control and extensibility, giving platform teams the tools to manage identity infrastructure with more confidence.',
  },
  {
    version: 'v0.5.0',
    publishedAt: '2026-04-12T00:00:00Z',
    title: 'Passwordless authentication, organizations, and email theming',
    summary:
      'Ferriskey 0.5.0 moves the product beyond core IAM administration with native passwordless sign-in, multi-tenant organization management, and customizable transactional emails.',
    kind: 'major',
    githubUrl: 'https://github.com/ferriskey/ferriskey/releases/tag/v0.5.0',
    compareUrl: 'https://github.com/ferriskey/ferriskey/compare/v0.4.3...v0.5.0',
    highlights: [
      'Adds native WebAuthn passkeys for passwordless authentication without heavy external infrastructure.',
      'Introduces Magic Link sign-in for teams that want a simpler passwordless user experience.',
      'Ships organizations and email builder theming so tenants and transactional emails can be managed directly from Ferriskey.',
    ],
    transition:
      'After the 0.4 line focused on observability, recovery, and token control, 0.5.0 turns that foundation into a more complete end-user and multi-tenant experience.',
  },
  {
    version: 'v0.4.3',
    publishedAt: '2026-03-24T11:40:26Z',
    title: 'Authentication URL hardening and release alignment',
    summary:
      'A focused patch that hardens authentication and registration URL generation, especially when Ferriskey runs behind a root path or a webapp URL with trailing slashes.',
    kind: 'patch',
    githubUrl: 'https://github.com/ferriskey/ferriskey/releases/tag/v0.4.3',
    compareUrl: 'https://github.com/ferriskey/ferriskey/compare/v0.4.2...v0.4.3',
    highlights: [
      'Normalizes login URL construction to avoid double slashes in authentication redirects.',
      'Applies root-path aware base URLs to authenticate, registration, and token exchange handlers.',
      'Bumps workspace and Helm chart versions together so the shipped artifacts stay aligned.',
    ],
    transition:
      'This closes the 0.4 line with a practical production fix: cleaner redirects, safer URL composition, and properly aligned release metadata.',
  },
  {
    version: 'v0.4.2',
    publishedAt: '2026-03-13T16:08:36Z',
    title: 'Dockerfile and Nginx packaging fixes',
    summary:
      'A packaging-focused patch release that fixes the delivery layer around the web application, with corrections in the Docker entrypoint, Dockerfile flow, and Nginx configuration.',
    kind: 'patch',
    githubUrl: 'https://github.com/ferriskey/ferriskey/releases/tag/v0.4.2',
    compareUrl: 'https://github.com/ferriskey/ferriskey/compare/v0.4.1...v0.4.2',
    highlights: [
      'Fixes the Dockerfile path so the packaged web application boots with the expected assets.',
      'Corrects the container entrypoint behavior in the release build.',
      'Updates Nginx configuration so the shipped image serves the app correctly.',
    ],
    transition:
      'It is a narrow release, but an important one: it turns the 0.4 branch into something easier to ship and verify in containers.',
  },
  {
    version: 'v0.4.1',
    publishedAt: '2026-03-12T22:43:07Z',
    title: 'Authentication callback flow refinement',
    summary:
      'A patch release centered on the authentication callback path, tightening refresh-token behavior and smoothing the post-login handoff.',
    kind: 'patch',
    githubUrl: 'https://github.com/ferriskey/ferriskey/releases/tag/v0.4.1',
    compareUrl: 'https://github.com/ferriskey/ferriskey/compare/v0.4.0...v0.4.1',
    highlights: [
      'Fixes the authentication callback flow after the broader 0.4.0 changes.',
      'Adjusts refresh-token logic so sign-in completion behaves more predictably.',
      'Stabilizes the handoff between the login journey and token lifecycle.',
    ],
    transition:
      'This patch serves as the functional correction right after 0.4.0 before the packaging fixes that landed in 0.4.2.',
  },
  {
    version: 'v0.4.0',
    publishedAt: '2026-03-12T11:30:32Z',
    title: 'Client scopes, Compass observability, and account recovery foundations',
    summary:
      'Version 0.4.0 is a major step forward for platform teams: token shaping improves, authentication flows become observable, and user recovery starts to land as a complete subsystem.',
    kind: 'major',
    githubUrl: 'https://github.com/ferriskey/ferriskey/releases/tag/v0.4.0',
    compareUrl: 'https://github.com/ferriskey/ferriskey/compare/v0.3.0...v0.4.0',
    highlights: [
      'Introduces client scopes, mappings, migrations, and API support for better token composition.',
      'Launches Compass runtime, database layer, API endpoints, and UI to inspect authentication flows.',
      'Adds password reset and SMTP management building blocks, including UI and infrastructure.',
    ],
    transition:
      'Once federation was established in 0.3.0, the next logical move was to improve policy control, visibility, and recovery across the sign-in journey.',
  },
  {
    version: 'v0.3.0',
    publishedAt: '2026-02-02T00:23:38Z',
    title: 'Federation becomes real',
    summary:
      'Ferriskey expands beyond local identity management with federation primitives, social login, LDAP support, and SSO endpoints.',
    kind: 'major',
    githubUrl: 'https://github.com/ferriskey/ferriskey/releases/tag/v0.3.0',
    compareUrl: 'https://github.com/ferriskey/ferriskey/compare/v0.2.1...v0.3.0',
    highlights: [
      'Adds the Abyss federation module and user federation entities and migrations.',
      'Ships social auth APIs, LDAP provider CRUD, sync and connection test endpoints.',
      'Improves login UX, error detail quality, and permissions hydration in the app.',
    ],
    transition:
      'At this point the project stops being only an internal IAM console and starts addressing real-world enterprise identity integration problems.',
  },
  {
    version: 'v0.2.1',
    publishedAt: '2026-01-16T16:58:38Z',
    title: 'Maintenance patch for the 0.2 line',
    summary:
      'A small release that backports the necessary fixes to keep the 0.2 branch versioned and consumable while larger federation work continues on main.',
    kind: 'patch',
    githubUrl: 'https://github.com/ferriskey/ferriskey/releases/tag/v0.2.1',
    compareUrl: 'https://github.com/ferriskey/ferriskey/compare/v0.2.0...v0.2.1',
    highlights: [
      'Cherry-picks targeted fixes from main into the 0.2 release line.',
      'Corrects release versioning before the next milestone.',
      'Keeps existing adopters on a stable branch without forcing a larger upgrade.',
    ],
    transition:
      'It is a short stop on the timeline, but it shows the project already treating release management as part of the product.',
  },
  {
    version: 'v0.2.0',
    publishedAt: '2025-12-30T16:48:43Z',
    title: 'Operations, webhooks, and admin surface expansion',
    summary:
      'Ferriskey broadens its operator story with webhooks, required actions, stronger admin pages, and the first serious steps toward event-driven integrations.',
    kind: 'major',
    githubUrl: 'https://github.com/ferriskey/ferriskey/releases/tag/v0.2.0',
    compareUrl: 'https://github.com/ferriskey/ferriskey/compare/v0.1.1...v0.2.0',
    highlights: [
      'Introduces webhook notifications and required actions in the authentication journey.',
      'Expands admin UX with realm settings, login settings, IdP overview, and UI polish across clients and roles.',
      'Lays groundwork for SeaWatch and strengthens deployment support with TLS and Docker improvements.',
    ],
    transition:
      'From here the roadmap opens up: not just authenticating users, but integrating identity events into the rest of the platform.',
  },
  {
    version: 'v0.1.1',
    publishedAt: '2025-08-11T09:44:38Z',
    title: 'First post-launch hardening pass',
    summary:
      'The first patch release focuses on correctness and release hygiene right after the initial public milestone.',
    kind: 'patch',
    githubUrl: 'https://github.com/ferriskey/ferriskey/releases/tag/v0.1.1',
    compareUrl: 'https://github.com/ferriskey/ferriskey/compare/v0.1.0...v0.1.1',
    highlights: [
      'Fixes session cookie handling to make authentication flows safer.',
      'Corrects Docker Compose execution context issues.',
      'Cleans up the Helm release workflow so tags are published more predictably.',
    ],
    transition:
      'This is where the team starts closing the gap between a fast-moving launch and a project people can trust to upgrade.',
  },
  {
    version: 'v0.1.0',
    publishedAt: '2025-08-07T16:19:02Z',
    title: 'The first public Ferriskey baseline',
    summary:
      'The first stable release establishes the platform core: realms, clients, users, roles, OpenID endpoints, admin UI, packaging, and deployment tooling.',
    kind: 'major',
    githubUrl: 'https://github.com/ferriskey/ferriskey/releases/tag/v0.1.0',
    highlights: [
      'Delivers the foundational IAM surface: realms, clients, roles, permissions, users, and authentication endpoints.',
      'Ships the first admin portal flows, including login, client management, role management, and user management.',
      'Adds Helm, operator, Docker, metrics, and documentation so Ferriskey can be evaluated as a real platform.',
    ],
  },
]

export const latestRelease = releaseNotes[0]

export const releaseNoteTranslations: Record<string, Record<string, ReleaseNoteTranslation>> = {
  'zh-CN': zhCN,
  'zh-TW': zhTW,
  fr: {
    'v0.13.0': {
      title: "Des clients qui s'authentifient avec un certificat, et des rôles qui suivent votre fournisseur d'identité",
      summary:
        "FerrisKey 0.13.0 ajoute le TLS mutuel : un client peut s'authentifier avec un certificat, et un access token peut être lié à ce certificat. Une connexion par un fournisseur d'identité externe peut maintenant attribuer des rôles, des groupes et des attributs à partir des claims de ce fournisseur. La version corrige aussi neuf failles de sécurité : lisez d'abord les notes de mise à jour si vous déléguez des droits d'administration.",
      highlights: [
        "Authentifie les clients avec un certificat (RFC 8705), auto-signé ou émis par une autorité de certification du realm, avec vérification de la révocation par CRL et OCSP. Les access tokens peuvent être liés au certificat, et un realm peut exiger un certificat de tous ses clients confidentiels. Les réglages sont dans la console et dans le chart Helm.",
        "Ajoute des mappers aux fournisseurs d'identité : une connexion par un fournisseur attribue des rôles, des groupes d'organisation, des attributs et des noms à partir de ses claims, une seule fois ou à chaque connexion.",
        'Corrige neuf failles de sécurité. Cinq sont de gravité haute : GHSA-38xv-qq5f-vjx9, GHSA-8rr8-cchv-m6vv, GHSA-9m22-3q7g-6m4r, GHSA-m92q-wgrc-4pfv et GHSA-287c-4fhq-3xq5. Deux sont moyennes : GHSA-67x3-q9vp-932h et GHSA-87v7-x7jx-mrh5. Deux sont faibles : GHSA-cfv7-57h5-mp2w et GHSA-rvr2-4w2p-2f84.',
        "Crée un client avec l'identifiant, l'identifiant de compte de service et le secret qu'il a déjà : une application peut passer à FerrisKey sans changer sa configuration.",
        "Envoie les emails de lien magique et de réinitialisation de mot de passe en dehors de la requête, et garde ceux qui attendent après un redémarrage.",
        "Limite par défaut une requête à 60 secondes et une instruction SQL à 30 secondes, construit l'issuer OIDC à partir de SERVER_PUBLIC_URL quand la variable est définie, et n'interroge plus la base de données dans la sonde de vivacité.",
      ],
      transition:
        "Vous pouvez mettre à jour directement depuis la 0.10, la 0.11 ou la 0.12. Sauvegardez d'abord la base : cette version contient 13 migrations depuis la 0.11 et la 0.12, et davantage depuis la 0.10. Les comptes avec un code à usage unique doivent maintenant le saisir après une connexion par un fournisseur d'identité, les liens de vérification d'email envoyés avant la mise à jour ne fonctionnent plus, et certains appels des administrateurs délégués répondent maintenant 403.",
    },
    'v0.12.1': {
      title: 'Les codes à usage unique et les liens magiques fonctionnent de nouveau sur les pages de login personnalisées',
      summary:
        "Un patch sur la 0.12.0 pour les realms qui utilisent un thème de portail personnalisé. Sur ces realms, le bouton de validation de la page du code à usage unique et de celle du lien magique ne faisait rien : un utilisateur avec TOTP ou un lien magique ne pouvait pas terminer sa connexion. Aucune migration de base de données ni changement de configuration.",
      highlights: [
        'Exécute la vérification du code à usage unique depuis une page totp personnalisée, comme la page par défaut : un mauvais code affiche son erreur et un code valide connecte l\'utilisateur.',
        "Vérifie un lien magique depuis une page magic_link_verify personnalisée : un lien invalide ou expiré affiche son erreur sur la page, et le bouton relance la vérification.",
        'Le chart Helm est publié sous le nom ferriskey 0.12.1.',
      ],
      transition:
        "Version de patch sur la 0.12.0 : aucune migration de base de données ni changement de configuration. Les realms qui gardent les pages de login par défaut n'étaient pas concernés.",
    },
    'v0.12.0': {
      title:
        'Des pages de login qui suivent le mode sombre et portent votre marque, et une permission qui ne fait que supprimer des utilisateurs',
      summary:
        "FerrisKey 0.12.0 s'occupe de la page de login que voient vos utilisateurs. Un thème du portail peut avoir une seconde palette qui suit le mode sombre du visiteur, un nouveau bloc « panneau de marque » place un logo, un titre, quelques points et des liens à côté du formulaire, et les champs de login et d'inscription fonctionnent mieux avec les lecteurs d'écran et les gestionnaires de mots de passe. Côté administration, une nouvelle permission delete_users supprime des comptes sans donner le droit d'en créer ni d'en modifier.",
      highlights: [
        "Ajoute une palette sombre facultative aux thèmes du portail. Le portail de login l'utilise quand le système du visiteur est en mode sombre, et revient à la palette claire sans rechargement. L'éditeur de thème gagne un panneau Palette qui crée la palette sombre à partir des couleurs claires et prévisualise l'une ou l'autre. Les thèmes enregistrés avant la 0.12 gardent une seule palette et s'affichent comme avant.",
        "Ajoute un bloc « panneau de marque » au constructeur du portail : un logo facultatif, un titre, 6 points et 4 liens au plus, placé avant, après ou au-dessus du formulaire. Le serveur vérifie chaque panneau à l'enregistrement d'une page ou d'une mise en page : le logo est une image de 128 Kio au plus avec un texte alternatif, et un lien est en https ou un chemin du même site.",
        "Rend les champs de login et d'inscription plus accessibles : les libellés atteignent un contraste de 4,5:1, un échec de connexion est relié à ses champs pour les lecteurs d'écran, et le bouton qui affiche le mot de passe a une cible de 44 px. Les gestionnaires de mots de passe reçoivent les bonnes indications et proposent un mot de passe généré sur les pages d'inscription et de réinitialisation.",
        "Ajoute une permission delete_users pour les tâches qui ne font que supprimer des comptes. Elle supprime des utilisateurs un par un ou en lot, sans le droit d'en créer, d'en modifier ou d'en lister, et ne permet pas de retirer un second facteur. L'éditeur de rôles et le client Rust la connaissent.",
        "Garde le claim email_verified d'un fournisseur d'identité lors d'un login fédéré quand il n'arrive que par userinfo, journalise chaque refresh token accordé, place les boutons des fournisseurs d'identité dans la carte de connexion par défaut, et empêche deux déploiements qui partagent une base de vider mutuellement leurs caches de tokens.",
        "L'opérateur Kubernetes quitte ce dépôt pour ferriskey/operator, où il repart d'une nouvelle base de code. Le chart Helm ferriskey et les images de l'API et de l'application web sont publiés comme avant.",
      ],
      transition:
        "Après deux versions consacrées aux protocoles et à la vie d'un realm, la 0.12 regarde la page que les gens voient vraiment. Aucune migration de base de données ni changement de configuration : passer de la 0.11.0 à la 0.12.0 revient à changer le tag de l'image ou la version du chart.",
    },
    'v0.11.0': {
      title:
        "Des clés et des secrets qui tournent, un realm qui change d'instance et un sélecteur de comptes",
      summary:
        "FerrisKey 0.11.0 s'occupe de la vie d'un realm dans la durée. Les clés de signature et les secrets des clients se renouvellent sans couper les tokens et les clients déjà en circulation, un realm entier s'exporte puis s'importe sur une autre instance avec ses identifiants et ses clés, et les clients peuvent s'authentifier avec un JWT signé et pousser leurs requêtes d'autorisation. Sur la page de login, un navigateur retient désormais les comptes qui s'y sont connectés.",
      highlights: [
        "Renouvelle et révoque les clés de signature d'un realm : une rotation crée une nouvelle clé active et laisse la précédente publiée dans le JWKS jusqu'à sa date de retrait, si bien que les tokens signés avant la rotation restent valides. Le secret d'un client se renouvelle de la même façon, avec une période de grâce de 30 jours au plus pendant laquelle l'ancien secret authentifie encore, et qui peut être écourtée.",
        "Authentifie les clients avec private_key_jwt et client_secret_jwt, à partir d'un jeu de clés fourni ou d'un jwks_uri, ajoute les pushed authorization requests (RFC 9126) avec un réglage par client qui les rend obligatoires, et renseigne les claims acr et amr en tenant compte de acr_values.",
        "Exporte un realm entier dans un seul fichier chiffré et l'importe sur une autre instance en gardant tous les identifiants : ceux des utilisateurs, les clients, les rôles, les clés de signature et leur kid, les sessions et les refresh tokens. Les tokens émis avant le déplacement restent valides et les refresh tokens continuent de fonctionner. Le fichier est protégé par une phrase de passe, et son format est documenté pour que d'autres outils puissent le lire.",
        "Chiffre en base les secrets des clients, ceux des fournisseurs d'identité, les mots de passe de connexion LDAP et les secrets de webhook quand SECRETS_ENCRYPTION_KEYS est défini, à côté des clés de signature, des graines TOTP et des mots de passe SMTP chiffrés depuis la 0.10.",
        "Ajoute un sélecteur de comptes au parcours de login : un navigateur garde les comptes qui s'y sont connectés, prompt=select_account, prompt=create et login_hint sont pris en compte sur l'endpoint d'autorisation, et le sélecteur est une page du portail personnalisable par thème. Chaque utilisateur peut lister ses propres sessions et en révoquer une, ou toutes les autres. Les pages d'authentification par défaut changent d'apparence et le portail est disponible en français.",
        "Reprend tous les correctifs des versions 0.10.1, 0.10.2 et 0.10.3, transmet aux règles toutes les propriétés d'une requête AuthZEN, et permet au schéma d'un realm d'étendre les types d'agents.",
      ],
      transition:
        "Là où la 0.10 ouvrait FerrisKey à de nouveaux appelants, la 0.11 regarde ce qui se passe après le premier déploiement : des clés et des secrets qu'il faut changer, un realm qu'il faut déplacer, et des clients qui doivent prouver leur identité avec mieux qu'un secret partagé. Cette version contient des migrations de base de données, appliquées au démarrage.",
    },
    'v0.10.3': {
      title:
        "Un verrouillage de compte qui tient à chaque étape du login, et un portail d'authentification plus strict",
      summary:
        "Un patch de sécurité sur la 0.10.2. Le verrouillage d'un compte s'applique dès la tentative suivante sur l'étape OTP et sur la réauthentification, et le portail d'authentification refuse les valeurs de thème qui pourraient sortir de leur règle CSS. Aucune migration de base de données ni changement de configuration.",
      highlights: [
        "Applique le verrouillage de compte sur l'étape OTP du login (GHSA-6rrv-6jqc-x2px, haute) et sur users/me/reauthenticate (GHSA-8pcj-7r68-hcpr, moyenne) : un verrou atteint à cet endroit refuse le code suivant tout de suite, alors qu'il ne tenait qu'après l'expiration du cache de configuration.",
        "Durcit le portail d'authentification (GHSA-6764-7226-gjxj, moyenne) : un thème ou une mise en page dont les identifiants de nœuds ou les valeurs de style pourraient sortir de leur règle CSS est refusé à l'enregistrement, l'endpoint de token répond à un compte verrouillé comme à un mauvais mot de passe, et les formulaires d'authentification envoient leurs champs en POST.",
        "Met à jour cookie, lettre, url et ammonia pour lever les avis RustSec ouverts sur ces dépendances.",
        "Sert les prérequis des pages du portail sans token, lit l'email vérifié d'un login GitHub depuis /user/emails, répond 400 à un mauvais code TOTP, et garde la connexion à l'application à travers les pages d'authentification et après la vérification de l'email.",
        "Le chart Helm est publié sous le nom ferriskey 0.10.3.",
      ],
      transition:
        "Version de patch sur la 0.10.2 : aucune migration de base de données ni changement de configuration. Deux réponses changent : le password grant sur un compte verrouillé répond comme pour un mauvais mot de passe, et l'enregistrement d'un thème avec un identifiant de nœud ou une valeur de style non sûrs est refusé avec un 422.",
    },
    'v0.10.2': {
      title:
        "Une suite de correctifs de sécurité sur les secrets et les liens d'identité, et un login par fournisseur qui garde son challenge PKCE",
      summary:
        "Un patch sur la 0.10.1 qui termine les contrôles de permissions commencés en 0.10.1 pour deux autres actions d'administration, et corrige un login via un fournisseur d'identité externe qui perdait son challenge PKCE. Aucune migration de base de données ni changement de configuration.",
      highlights: [
        "Borne la révélation d'un secret et la suppression d'un lien par les permissions de la cible : un admin ne peut plus révéler le secret d'un client, ni supprimer les liens de fournisseur d'identité d'un utilisateur, quand le compte de service de ce client ou cet utilisateur détient des permissions que l'admin n'a pas.",
        "Reprend la session par cookie lors d'un login par fournisseur, pour que le challenge PKCE soit conservé pendant l'aller-retour vers le fournisseur d'identité externe.",
        "Le chart Helm est publié sous le nom ferriskey 0.10.2.",
      ],
      transition:
        "Version de patch sur la 0.10.1 : aucune migration de base de données ni changement de configuration, la mise à jour se résume à un changement d'image et de chart.",
    },
    'v0.10.1': {
      title:
        "Une élévation de privilèges corrigée, des passkeys qui valident l'OTP et un parcours de token moins coûteux",
      summary:
        "Un patch pour la ligne 0.10 qui corrige une élévation de privilèges de sévérité haute (GHSA-rpr6-r33g-3fqr) : un admin de realm qui n'avait que manage_users pouvait réinitialiser le mot de passe d'un compte aux droits plus larges, comme un admin manage_realm, et prendre le contrôle du realm. Il permet aussi à un login par passkey de répondre au challenge OTP et apporte le travail de performance sur les tokens et les sessions mergé après la 0.10.0.",
      highlights: [
        "Borne toute modification d'un compte par les permissions de l'appelant : réinitialiser un mot de passe, importer ou supprimer un credential, modifier un profil, supprimer un utilisateur, retirer un rôle, modifier des attributs et déverrouiller un compte sont refusés quand la cible détient une permission que l'appelant n'a pas, sauf si l'appelant détient manage_realm. L'assignation de rôles suivait déjà cette règle. Exploiter la faille demandait un rôle d'admin dans le même realm.",
        "Permet à un login par passkey de répondre au challenge OTP : un utilisateur qui a à la fois une passkey et un TOTP n'est plus bloqué à la deuxième étape.",
        "Vérifie la signature du token avant de charger son utilisateur, et signale un token inactif à l'introspection dès que la session qu'il désigne est terminée.",
        "Rend le refresh grant moins coûteux et arrête de stocker chaque access token émis, garde en mémoire entre les requêtes les sessions actives et les tokens non révoqués, construit une seule fois le JWKS du realm, conserve la paire de clés RSA parsée, et livre un pool de base de données par défaut plus petit avec des caches de configuration bornés.",
        "Utilise l'email complet comme nom d'utilisateur à l'inscription et affiche les erreurs d'inscription sur les pages du portail. Cette version embarque des migrations de base de données, exécutées au démarrage.",
      ],
      transition:
        "Tous les commits mergés sur main depuis la 0.10.0, rétroportés sur la ligne 0.10, pour que les déploiements reçoivent le correctif de sécurité et le travail de performance sans attendre la 0.11.",
    },
    'v0.10.0': {
      title:
        "Serveur d'autorisation pour MCP, autorisation des tenants avec Cedar et un parcours de login durci",
      summary:
        "FerrisKey 0.10.0 permet à un realm de servir de serveur d'autorisation à un serveur MCP et ajoute des règles d'autorisation par tenant, évaluées avec Cedar derrière un endpoint AuthZEN. L'essentiel du cycle est passé dans le parcours de login lui-même : un audit OIDC s'est conclu par une quarantaine de correctifs, les secrets sont scellés au repos et le token endpoint exécute beaucoup moins de requêtes SQL par grant.",
      highlights: [
        "Fait d'un realm le serveur d'autorisation d'un serveur MCP : métadonnées RFC 8414, paramètre iss dans la réponse d'autorisation (RFC 9207), resource indicators (RFC 8707), Client ID Metadata Documents et Dynamic Client Registration (RFC 7591). Un client MCP découvre le realm, s'enregistre et connecte l'utilisateur sans client créé à la main. Les deux modes d'enregistrement sont des options du realm, désactivées par défaut.",
        "Ajoute l'autorisation des tenants : un realm stocke ses propres règles, les valide et les évalue avec Cedar, charge les faits d'un principal depuis PostgreSQL et répond à ses applications via un endpoint d'évaluation AuthZEN 1.0 appelé par un service account. L'endpoint est désactivé par défaut.",
        "Livre une quarantaine de correctifs de sécurité et de protocole issus d'un audit OIDC dont les constats ont d'abord été écrits sous forme de tests en échec : échange du code atomique avec révocation en cas de rejeu, PKCE obligatoire sur les nouveaux clients, une seule méthode d'authentification client sur tous les endpoints avec limitation des échecs, routes de l'API de management qui n'acceptent que les tokens émis pour elles, logins fédérés liés par email uniquement à un compte vérifié, et consentement, mode maintenance et verrouillage appliqués à toutes les façons de terminer un login.",
        "Scelle les clés de signature des realms, les seeds TOTP et les mots de passe SMTP en AES-256-GCM quand SECRETS_ENCRYPTION_KEYS est défini, avec rotation des clés et un balayage au démarrage qui scelle les valeurs encore stockées en clair. La console garde ses tokens par onglet sous une content security policy, et les templates d'email sont assainis côté serveur.",
        "Réduit le travail d'un login : realms, clients, scopes et mappers sont servis depuis la mémoire entre les requêtes, les écritures d'audit et de Compass sont groupées, un login navigateur passe de 79 à 51 requêtes SQL et les tokens client_credentials sont émis sans aller-retour en base. Le coût Argon2 devient un réglage, et chaque listing de l'API est paginé avec un contrat commun.",
      ],
      transition:
        "Là où la 0.9 plaçait la frontière entre realms sous le contrôle du compilateur, la 0.10 ouvre FerrisKey à deux nouveaux appelants, les clients MCP et les points d'application des politiques des applications tenantes, et consacre le reste du cycle à rendre le parcours de login à la fois plus strict et moins coûteux.",
    },
    'v0.9.0': {
      title:
        "Token exchange, back-channel logout et isolation des realms garantie par le système de types",
      summary:
        "FerrisKey 0.9.0 ajoute le token exchange RFC 8693 avec des policies de délégation, l'OIDC Back-Channel Logout et un écran de consentement, et reprend les hashes de mots de passe d'autres systèmes. En dessous, chaque port de dépôt prend désormais un scope de realm, ce qui a fermé toute une classe de bugs d'accès entre realms.",
      highlights: [
        "Implémente le token exchange RFC 8693 pour réduire un scope, viser un autre service et déléguer : activation par client, policies de délégation avec plafond de scope et interrupteurs séparés pour l'impersonation et la délégation, actor tokens, claim act avec chaîne d'acteurs, onglet de console pour gérer les policies et entrée dans le document de discovery.",
        "Ajoute l'OIDC Back-Channel Logout avec ses réglages dans la console, les paramètres prompt et max_age, un réglage remember me qui change désormais la durée du cookie SSO, une session SSO remise aux étapes de connexion MFA et un écran de consentement thémable pour les scopes optionnels d'un client.",
        "Fait que les migrations depuis d'autres systèmes d'identité gardent leurs utilisateurs : les hashes bcrypt sont importés puis ré-encodés en argon2id à la première connexion, et un utilisateur peut être créé avec un id fourni par l'appelant pour que le claim sub survive. Avec la CLI, les équipes peuvent importer leurs utilisateurs Supabase avec leurs mots de passe.",
        "Reconstruit la livraison des webhooks sur une outbox persistée avec des politiques de retry par realm et par webhook, un historique des livraisons, le rejeu manuel et la régénération du secret de signature, et traduit la console en anglais et en chinois simplifié, avec des erreurs d'API localisées à partir d'un code de raison stable.",
        "Fait passer le realm par chaque port de dépôt avec un type RealmScope, ce qui a transformé une série de bugs d'accès entre realms en erreurs de compilation, et corrige une quinzaine d'entre eux : sessions de login, passkeys, rôles, credentials, whitelists de maintenance et rôles realm-admin délégués sont désormais confinés au realm de l'URL, et l'access token n'est plus donné dans un cookie.",
      ],
      transition:
        "Là où la 0.8 se tournait vers l'intérieur pour bâtir des fondations vérifiables, la 0.9 les met à profit : la frontière entre realms est maintenant contrôlée par le compilateur, et la surface protocolaire s'élargit avec le token exchange, le back-channel logout et le consentement.",
    },
    'v0.8.0': {
      title:
        "SAML 2.0, une console d'administration reconstruite et une codebase reprise en profondeur",
      summary:
        "FerrisKey 0.8.0 ajoute un fournisseur d'identité SAML 2.0 complet à côté d'OIDC et reconstruit toute l'interface d'administration, mais l'essentiel du cycle est passé dans les fondations : le workspace est découpé de 10 crates en 36 et la suite de tests passe de 395 à 1245 tests.",
      highlights: [
        "Livre un fournisseur d'identité SAML 2.0 complet à côté d'OIDC : parsing des AuthnRequest, bindings HTTP, canonicalisation XML exclusive, signatures XML-DSig enveloppées, certificat X509 auto-signé dérivé de la clé de signature du realm et configuration des service providers depuis la console.",
        "Reconstruit toute l'interface d'administration au style FerrisKey, sur 15 écrans IAM et 5 sections de console, remplace les deux interfaces qui cohabitaient et ajoute les thèmes clair, sombre et système.",
        "Découpe le workspace de 10 crates en 36 aux frontières explicites, fait passer la suite de tests de 395 à 1245 tests et branche les suites d'intégration que l'intégration continue n'avait jamais réellement exécutées.",
        "Ancre le SSO sur la session utilisateur plutôt que sur l'access token, si bien que révoquer une session invalide aussi ses refresh tokens, chaîne le journal d'audit SeaWatch par hash pour rendre toute altération visible, et livre une vingtaine de correctifs de sécurité dont PKCE, la rotation des refresh tokens avec détection de réutilisation, le verrouillage de compte et la signature des livraisons webhook.",
      ],
      transition:
        "Là où la 0.7 poussait vers l'extérieur sur la couverture protocolaire et le branding, la 0.8 se tourne vers l'intérieur. Elle consacre autant d'effort aux frontières entre crates, aux tests et à l'intégration continue qu'aux fonctionnalités, pour que la surface accumulée au fil des releases repose enfin sur quelque chose de vérifiable.",
    },
    'v0.7.2': {
      title: 'Rôles de realm rétablis dans les tokens émis sur la ligne 0.7',
      summary:
        "Un patch pour la ligne 0.7 qui rétroporte un correctif d'assemblage des tokens : les rôles de realm assignés directement à un utilisateur étaient perdus lors de la construction des claims, si bien que realm_access.roles revenait vide même avec le client scope roles par défaut et un mapper de rôles de realm configuré.",
      highlights: [
        "Rétroporte le correctif d'assemblage des claims pour les rôles de realm assignés directement à un utilisateur, qui étaient ignorés en silence et n'atteignaient jamais le mapper de rôles de realm.",
        "Rétablit realm_access.roles pour les utilisateurs dont les rôles viennent d'une assignation directe et non d'un groupe, ce qui obligeait jusque-là à passer par un groupe pour que le rôle remonte.",
        'Réaligne les versions du workspace, du chart Helm et du chart operator pour garder des artefacts cohérents.',
      ],
      transition:
        "Un unique commit rétroporté sur la ligne 0.7, pour que les déploiements qui s'appuient sur les rôles de realm dans les tokens n'aient pas à attendre la fin du cycle 0.8.",
    },
    'v0.7.1': {
      title: 'Correctif de packaging Nginx pour la ligne 0.7',
      summary:
        "Un petit patch qui rétroporte un correctif de configuration Nginx dans la ligne de release 0.7 pour que l'image de l'application web packagée continue de servir correctement.",
      highlights: [
        "Rétroporte le correctif Nginx dans la 0.7.1 pour que la webapp packagée soit servie correctement dans l'image livrée.",
        'Réaligne les versions du workspace, du chart Helm et du chart operator pour garder des artefacts cohérents.',
        "Maintient la branche 0.7 prête pour la production sans imposer une montée de version plus large.",
      ],
      transition:
        "Un suivi ciblé de la 0.7.0 qui garantit une livraison propre en environnement conteneurisé.",
    },
    'v0.7.0': {
      title: "Device authorization flow et builder de thèmes du portail",
      summary:
        "FerrisKey 0.7.0 apporte le grant OAuth 2.0 Device Authorization (RFC 8628) de bout en bout ainsi qu'un builder de thèmes du portail complet, permettant d'embarquer des appareils à saisie limitée et de personnaliser entièrement l'expérience de connexion.",
      highlights: [
        "Implémente le flow OAuth 2.0 Device Authorization complet (RFC 8628): endpoint d'autorisation device, grant token device_code, page de vérification et configuration dans la console CIAM.",
        "Livre un builder de thèmes du portail avec layouts par page, design tokens, aperçu en direct et éditeur basé sur iframe pour personnaliser entièrement le portail de login hébergé.",
        "Ajoute la gestion des applications CIAM, la reprise du flow OAuth après reset de mot de passe, le support basic auth et plusieurs correctifs de conformité OIDC (discovery et nonce).",
      ],
      transition:
        "Le contrôle opérationnel étant posé en 0.6, la ligne 0.7 se tourne vers la couverture protocolaire côté développeurs et le branding côté utilisateurs finaux, rendant FerrisKey à la fois plus conforme aux standards et plus personnalisable.",
    },
    'v0.6.1': {
      title: "Correctifs des flows d'authentification et finitions passkey",
      summary:
        "Un patch pour la ligne 0.6 qui regroupe un ensemble de correctifs des flows d'authentification: configuration passkey, gestion du challenge OTP, brokering de fournisseurs d'identité et gestion des redirect URIs.",
      highlights: [
        "Affine l'expérience de configuration des passkeys et fiabilise le flow de challenge OTP sur le parcours de login.",
        "Corrige le flow de broker login du fournisseur d'identité GitHub et nettoie la gestion des redirect URIs.",
        "Fluidifie le parcours de login et de callback post-authentification côté frontend.",
      ],
      transition:
        "Juste après les fonctionnalités opérationnelles de la 0.6.0, ce patch resserre l'expérience d'authentification au quotidien avant le travail plus large de la 0.7.",
    },
    'v0.6.0': {
      title: "Mode maintenance, attributs utilisateur et tracing OpenTelemetry",
      summary:
        "FerrisKey 0.6.0 introduit deux grandes capacités plateforme, un mode maintenance natif et des attributs utilisateur extensibles, ainsi qu'un support complet du tracing OpenTelemetry pour l'observabilité en production.",
      highlights: [
        "Livre un mode maintenance de bout en bout permettant aux administrateurs de suspendre les opérations utilisateur de façon contrôlée lors d'une mise à jour ou d'un incident, tout en conservant l'accès admin.",
        "Ajoute le support des attributs utilisateur pour stocker des métadonnées clé-valeur arbitraires sur les utilisateurs et les propager dans les tokens via les protocol mappers.",
        "Intègre le tracing OpenTelemetry et le bridge OTLP pour une compatibilité native avec les stacks d'observabilité comme Grafana Tempo et Jaeger.",
      ],
      transition:
        "Après les fondations passwordless et multi-tenant de la 0.5.0, cette release met l'accent sur le contrôle opérationnel et l'extensibilité, pour donner aux équipes plateforme les outils nécessaires à une gestion de l'infrastructure d'identité plus sereine.",
    },
    'v0.5.0': {
      title: 'Authentification passwordless, organisations et thèmes email',
      summary:
        "Ferriskey 0.5.0 dépasse l'administration IAM de base avec l'authentification passwordless native, la gestion multi-tenant par organisations et la personnalisation des emails transactionnels.",
      highlights: [
        "Ajoute les passkeys WebAuthn natives pour une authentification passwordless sans infrastructure externe complexe.",
        "Introduit Magic Link pour offrir une expérience de connexion plus fluide aux utilisateurs qui veulent éviter les mots de passe.",
        "Livre les organisations et les thèmes de l'email builder pour gérer les tenants et les emails transactionnels directement depuis Ferriskey.",
      ],
      transition:
        "Après une ligne 0.4 centrée sur l'observabilité, la récupération de compte et le contrôle des tokens, la 0.5.0 transforme ces fondations en une expérience plus complète pour les utilisateurs finaux et les contextes multi-tenant.",
    },
    'v0.4.3': {
      title: "Durcissement des URLs d'authentification et alignement de release",
      summary:
        "Un patch ciblé qui fiabilise la génération des URLs d'authentification et d'inscription, notamment lorsque Ferriskey tourne derrière un `root_path` ou avec une URL webapp terminée par un slash.",
      highlights: [
        "Normalise la construction des URLs de login pour éviter les doubles slashs dans les redirections d'authentification.",
        "Applique des base URLs tenant compte du `root_path` dans les handlers d'authenticate, registration et token exchange.",
        "Réaligne les versions du workspace et du chart Helm pour garder des artefacts cohérents.",
      ],
      transition:
        "Cette release clôt la ligne 0.4 avec un correctif concret de production: des redirections plus propres, une composition d'URL plus sûre et des métadonnées de release alignées.",
    },
    'v0.4.2': {
      title: 'Correctifs Dockerfile et packaging Nginx',
      summary:
        "Un patch centré sur le packaging qui corrige la couche de livraison de l'application web, avec des ajustements sur l'entrypoint Docker, le flux du Dockerfile et la configuration Nginx.",
      highlights: [
        "Corrige le chemin du Dockerfile pour que l'application packagée démarre avec les bons assets.",
        "Corrige le comportement de l'entrypoint dans le build de release.",
        "Met à jour la configuration Nginx pour que l'image livrée serve correctement l'application.",
      ],
      transition:
        "La portée est volontairement étroite, mais importante: la branche 0.4 devient plus simple à livrer et à vérifier en environnement conteneurisé.",
    },
    'v0.4.1': {
      title: "Ajustements du flow de callback d'authentification",
      summary:
        "Un patch centré sur le callback d'authentification, qui resserre le comportement du refresh token et fluidifie la fin du parcours de connexion.",
      highlights: [
        "Corrige le flow de callback d'authentification après les changements plus larges de la 0.4.0.",
        "Ajuste la logique de refresh token pour rendre la fin de connexion plus prévisible.",
        "Stabilise le passage entre le parcours de login et le cycle de vie du token.",
      ],
      transition:
        "Ce patch sert de correctif fonctionnel juste après la 0.4.0, avant les fixes de packaging livrés en 0.4.2.",
    },
    'v0.4.0': {
      title: 'Client scopes, observabilité Compass et fondations de récupération de compte',
      summary:
        "La version 0.4.0 marque une vraie avancée pour les équipes plateforme: la composition des tokens progresse, les flows d'authentification deviennent observables et la récupération de compte commence à former un sous-système cohérent.",
      highlights: [
        "Introduit les client scopes, mappings, migrations et APIs pour mieux composer les tokens.",
        "Lance le runtime Compass, sa couche base de données, ses endpoints API et son UI pour inspecter les flows d'authentification.",
        "Ajoute les briques de reset password et de gestion SMTP, côté UI comme côté infrastructure.",
      ],
      transition:
        "Une fois la fédération posée en 0.3.0, l'étape logique suivante était d'améliorer le contrôle, la visibilité et la récupération sur tout le parcours de connexion.",
    },
    'v0.3.0': {
      title: 'La fédération devient réelle',
      summary:
        "Ferriskey dépasse la simple gestion d'identité locale avec des primitives de fédération, du social login, du support LDAP et des endpoints SSO.",
      highlights: [
        "Ajoute le module de fédération Abyss ainsi que les entités et migrations de user federation.",
        "Livre les APIs de social auth, le CRUD des providers LDAP, la synchro et les endpoints de test de connexion.",
        "Améliore l'expérience de login, la qualité des erreurs et l'hydratation des permissions dans l'application.",
      ],
      transition:
        "À partir de là, le projet n'est plus seulement une console IAM interne: il commence à traiter de vrais cas d'intégration d'identité en environnement entreprise.",
    },
    'v0.2.1': {
      title: 'Patch de maintenance pour la ligne 0.2',
      summary:
        "Une petite release qui rétroporte les correctifs nécessaires pour garder la branche 0.2 versionnée et utilisable pendant que le travail de fédération continue sur main.",
      highlights: [
        'Cherry-pick de correctifs ciblés depuis main vers la ligne 0.2.',
        'Corrige le versioning avant le jalon suivant.',
        "Permet aux premiers adopteurs de rester sur une branche stable sans forcer une montée de version plus large.",
      ],
      transition:
        "C'est une étape courte dans la timeline, mais elle montre déjà que la gestion des releases fait partie du produit.",
    },
    'v0.2.0': {
      title: 'Ops, webhooks et extension de la surface admin',
      summary:
        "Ferriskey élargit son histoire opérateur avec les webhooks, les required actions, des pages d'administration plus solides et les premiers vrais pas vers des intégrations pilotées par événements.",
      highlights: [
        "Introduit les notifications webhook et les required actions dans le parcours d'authentification.",
        "Étend l'UX admin avec les paramètres de realm, les réglages de login, la vue d'ensemble IdP et de nombreuses finitions sur les clients et rôles.",
        "Pose les bases de SeaWatch et renforce le support de déploiement avec TLS et des améliorations Docker.",
      ],
      transition:
        "À partir de là, la roadmap s'ouvre: il ne s'agit plus seulement d'authentifier, mais aussi d'intégrer les événements d'identité au reste de la plateforme.",
    },
    'v0.1.1': {
      title: 'Premier durcissement post-lancement',
      summary:
        "Le premier patch se concentre sur la correction et l'hygiène de release juste après le premier jalon public.",
      highlights: [
        "Corrige la gestion des cookies de session pour rendre les flows d'authentification plus sûrs.",
        "Corrige des problèmes de contexte d'exécution avec Docker Compose.",
        "Nettoie le workflow de release Helm pour publier les tags de manière plus prévisible.",
      ],
      transition:
        "C'est le moment où l'équipe commence à refermer l'écart entre un lancement rapide et un projet en lequel on peut avoir confiance pour monter de version.",
    },
    'v0.1.0': {
      title: 'La première base publique de Ferriskey',
      summary:
        "La première release stable pose le socle de la plateforme: realms, clients, utilisateurs, rôles, endpoints OpenID, UI d'administration, packaging et outillage de déploiement.",
      highlights: [
        "Livre le socle IAM: realms, clients, rôles, permissions, utilisateurs et endpoints d'authentification.",
        "Livre les premiers flows du portail d'administration, dont login, gestion des clients, des rôles et des utilisateurs.",
        "Ajoute Helm, operator, Docker, métriques et documentation pour permettre d'évaluer Ferriskey comme une vraie plateforme.",
      ],
    },
  },
}
