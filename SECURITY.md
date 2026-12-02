# Security Policy

## Supported versions

Security fixes are applied to the latest version of the `main` branch.

## Reporting a vulnerability

Please do not disclose vulnerability details in a public issue, pull request,
or discussion.

Use GitHub's private
[Report a vulnerability](https://github.com/Harrykalsi24/whitehorn/security/advisories/new)
form instead. Include, when available:

- A clear description of the vulnerability and its potential impact
- The affected files, dependencies, configuration, or commit
- Steps to reproduce the issue or a minimal proof of concept
- Any suggested mitigation or fix

We will acknowledge the report as soon as practical, investigate it, and
coordinate with you before any public disclosure.

## Scope

Security reports may cover:

- Code and dependencies shipped on the `main` branch
- Repository configuration or defaults that could make the storefront insecure

Third-party services and vulnerabilities in unrelated websites are outside
this project's security scope.

## Hosting and abuse resilience

This site is a static export (`next build`, `output: "export"`) served by
GitHub Pages. There is no server, no API route, no form, and no user input
handled anywhere in the codebase, so there is no application layer to
attack — the only abuse vector is raw traffic volume, which GitHub's CDN
absorbs. Product images are kept small (progressive JPEG, ~450 KB total)
so a traffic spike costs little bandwidth. For stronger protection
(WAF, rate limiting, Under Attack mode), the site would need a custom
domain fronted by a CDN such as Cloudflare — that is a DNS decision, not
a code change.
