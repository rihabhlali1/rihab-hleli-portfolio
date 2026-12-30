# Security policy

The portfolio is static: no database, server-side login, API secrets, tracking scripts, or runtime third-party libraries. Deployment uses GitHub Pages and its short-lived workflow identity. The default Pages domain enforces HTTPS.

Please report potential vulnerabilities privately using GitHub's private vulnerability reporting feature when enabled, or contact the portfolio owner through the professional contact information on the website. Avoid posting personal information, credentials, or exploit details in public issues.

Security controls include a restrictive HTML content security policy, referrer policy, pinned first-party Actions, minimal workflow permissions, no deployment from pull requests, dependency update monitoring for workflow Actions, and a Git ignore list for sensitive local files. These controls reduce risk; they do not constitute a full penetration test. GitHub Pages manages its own HTTP response headers.
