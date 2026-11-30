# Hostinger deployment target

The clone serves **https://www.newlifecrc.org** from `continuity/current-site`.
Upload the contents of `dist-continuity/`, including its generated `.htaccess`, to the document root assigned to newlifecrc.org. Do not upload the repository or the redesign's `dist/`.

`newlifecrc.htaccess` is the tracked copy of the generated hosting rules. It normalizes HTTP/apex traffic to HTTPS/www and preserves four historical navigation aliases. Existing page URLs are served directly. Unknown routes return 404.

The former `old-domain.htaccess` has been removed: its cross-domain redirects are obsolete for this phase. **Do not deploy older ZIPs or old redirect files.** New artifacts must declare newlifecrc.org in their manifest.

See `../../docs/GIT_DEPLOYMENT_STRATEGY.md` and `../HOSTINGER_CHECKLIST.md`. Domain migration rules will be prepared against the finished redesign later.
