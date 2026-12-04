# 尹淑梅醫館（wsmd.org）

Static rebuild of the published Wix site
[https://a510043584.wixsite.com/my-site-3](https://a510043584.wixsite.com/my-site-3),
prepared so the already-renewed domain **wsmd.org** can later be pointed here.

This repository is a standalone site. It is **not** part of ykimed.com,
and **DNS has not been changed**. A `CNAME` file for `wsmd.org` is included
for GitHub Pages, but the domain should be assigned only after review.

## Preview

GitHub Pages (project site): https://a51004358-commits.github.io/wsmd-org/

## Source

- Primary: Wix site my-site-3 (recrawled 2026-12-04) and the 2026-10-09 archive.
- Shop prices, post wording, About 簡體 biography, and contact details follow the live Wix pages.
- There is no online checkout; enquiries go to the original contact paths (email, phone, HKTVmall).

## Local preview

Serve the repository root, for example:

```bash
python3 -m http.server 8080
```

Then open http://127.0.0.1:8080/

## Custom domain (not active yet)

A GitHub Pages `CNAME` file for **wsmd.org** is in [`dns/CNAME`](dns/CNAME).
It is **not** at the site root, so the GitHub Pages preview URL keeps working
until DNS is pointed at this repository. When Reid is ready to switch the
domain, copy `dns/CNAME` to the repository root and set the Wix/domain DNS
as documented by GitHub Pages (do not do this until asked).
