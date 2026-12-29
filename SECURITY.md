# Security operations

No website can be guaranteed invulnerable. Keep defenses layered and independently review changes before publishing.

- Owners: use unique strong credentials, passkeys or security keys for hosting and domain accounts, secure recovery codes offline, and review access and active sessions periodically. Do not put credentials or customer data into repositories, logs, build artifacts or issue reports.
- Every release: install locked dependencies, run both dependency audits and the complete test suite, review dependency and code-scanning findings, verify the production commit and smoke-test the deployed public pages and protected APIs without sending real customer data. Maintain fast, reversible deployments.
- Treat the admin inventory and customer enquiries as private. Unlisted review links and noindex directives are not authentication. Never publish confidential material to a public static directory. Keep personal data only as long as needed; arrange owner-approved exports and recovery drills where appropriate.
- Keep domain auto-renewal, HTTPS, strong account recovery, security monitoring and email-domain protection current. Evaluate stronger identity controls in stages with tested recovery and owner enrollment before changing login requirements.
- [Report security issues privately](https://github.com/genXplatinum/lovelace/security/advisories/new). Never post customer records, secrets or exploit details in public issues.

References: [OWASP HTTP headers](https://cheatsheetseries.owasp.org/cheatsheets/HTTP_Headers_Cheat_Sheet.html), [CSP](https://cheatsheetseries.owasp.org/cheatsheets/Content_Security_Policy_Cheat_Sheet.html), [Session management](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html), [GitHub Actions security](https://docs.github.com/en/actions/security-for-github-actions/security-guides/security-hardening-for-github-actions).
