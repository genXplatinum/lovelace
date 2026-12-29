# Security operations

No website can be guaranteed invulnerable. Keep defenses layered and independently review changes before publishing.

- Owners: use unique strong credentials, passkeys or security keys for hosting and domain accounts, secure recovery codes offline, and review access and active sessions periodically. Do not put credentials or customer data into repositories, logs, build artifacts or issue reports.
- Every release: install locked dependencies, run both dependency audits and the complete test suite, review dependency and code-scanning findings, verify the production commit and smoke-test the deployed public pages and protected APIs without sending real customer data. Maintain fast, reversible deployments.
- Treat the admin inventory and customer enquiries as private. Unlisted review links and noindex directives are not authentication. Never publish confidential material to a public static directory. Keep personal data only as long as needed; arrange owner-approved exports and recovery drills where appropriate.
- Keep domain auto-renewal, HTTPS, strong account recovery, security monitoring and email-domain protection current. Evaluate stronger identity controls in stages with tested recovery and owner enrollment before changing login requirements.
- [Report security issues privately](https://github.com/genXplatinum/lovelace/security/advisories/new). Never post customer records, secrets or exploit details in public issues.

## Owner sessions

The private studio portal allows **one active sign-in**. Signing in from a second device or browser invalidates the previous token. The absolute lifetime is 20 minutes; activity cannot extend it. Returning to a backgrounded tab first checks session status without listing customer enquiries. The browser keeps tokens only in memory and removes loaded enquiries from a covered tab. Information already seen or copied cannot be withdrawn.

The current backend keeps one private session slot, containing a verifier-bound non-reusable proof and issue/expiry times (or a revocation marker). Login replaces that slot; logout uses the matching ETag so a delayed logout cannot revoke a newer sign-in. Login and a normal inbox read each still require one session-storage operation. Enquiries are not modified by session maintenance. Pre-release hashed session records are ignored rather than swept or published.

**Lost device:** Sign in at the usual studio address from a trusted device. The prior token is no longer accepted by the current backend. If the password may be exposed, use the owner's established Netlify project recovery process to replace the function-scoped production password verifier, redeploy and verify access with a new sign-in. Never paste passwords, verifier values, or recovery codes into chat, issues, build logs, or source. Check existing platform deployment permalinks and rollback options separately: old, immutable backend versions may retain their original behavior. A release must not promise to revoke data already returned to a browser or to change historical deployments.

**Release order:** Start with the updated backend, then publish the admin interface. Old tabs may need one fresh sign-in at cutover. Never rotate a live credential, disable an existing login method or delete customer records as part of this release.

## Staging passkeys without locking out the sole owner

Passkeys are **not enabled for the studio portal by this release**. Do not let a password-only session silently bind the portal's first authenticator, accept just a browser claim of success, or force a first-time factor with no tested recovery path.

1. Select a managed identity provider that supports passkeys and phishing-resistant sign-in policies, and establish the single allowed owner identity out of band. Arrange two independently accessible authenticators and a private recovery method; the owner, not a developer, retains them.
2. In an isolated, synthetic-data environment, integrate the provider with the backend, not just a sign-in screen. Require the intended issuer, audience, stable owner identity, and the provider's documented assurance policy. Test cancellation, expired or absent assurance, two authenticators, recovery, and session revocation. Do not expose production inbox data or production authentication material to this environment.
3. With the owner present, use the verified enrollment flow to register and test both authenticators in fresh browser sessions. Review immutable deployment URLs and any alternate API paths so enforcement cannot accidentally be limited to one frontend. Only then schedule an explicit cutover that disables password-only entry. Recovery and rollback must not silently downgrade authentication. Until then, do not claim the portal has MFA.

References for these controls: [Netlify Blobs conditional writes and consistency](https://docs.netlify.com/build/data-and-storage/netlify-blobs/), [Google's passkey server implementation guidance](https://developers.google.com/identity/passkeys/developer-guides/server-introduction), [OWASP guidance for replacing MFA factors](https://cheatsheetseries.owasp.org/cheatsheets/Multifactor_Authentication_Cheat_Sheet.html#changing-mfa-factors).

References: [OWASP HTTP headers](https://cheatsheetseries.owasp.org/cheatsheets/HTTP_Headers_Cheat_Sheet.html), [CSP](https://cheatsheetseries.owasp.org/cheatsheets/Content_Security_Policy_Cheat_Sheet.html), [Session management](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html), [GitHub Actions security](https://docs.github.com/en/actions/security-for-github-actions/security-guides/security-hardening-for-github-actions).
