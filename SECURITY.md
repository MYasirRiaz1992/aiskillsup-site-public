# Security Policy

## Reporting a vulnerability

If you find a security problem in this repo or on the AISkillsUp Academy site, do not open a public issue. Contact the site owner, Muhammad Yasir Riaz, through the contact page on the site: https://aiskillsup-site.pages.dev/contact/

Give a clear description of the problem, the steps to reproduce it, and the impact. The owner will reply and fix it.

## What we do

- Secrets are never committed to this repo. GitHub secret scanning and push protection are on.
- Dependencies are reviewed before merging. Dependabot alerts are on.
- The `main` branch is protected by a ruleset: no direct pushes, no force pushes, no deletions, pull request required, checks required, no admin bypass.
- Staging is noindex and carries no production data.
