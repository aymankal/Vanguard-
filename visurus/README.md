# Visurus website (visurus.com)

Static site for Visurus, the operator-led venture platform (formerly Vanguard Ventures). Plain HTML, CSS and JS, with no framework and no build step on Vercel.

```
visurus/
  src/build.mjs   page generator: shared header/footer, SEO tags, all page copy
  site/           deployable output (Vercel project root): HTML, style.css, script.js, assets/, vercel.json
```

## Edit and rebuild
1. Change copy or pages in `src/build.mjs`. Change styles directly in `site/style.css` and behaviour in `site/script.js`.
2. Run `node visurus/src/build.mjs`. It rewrites the HTML pages, `sitemap.xml`, `robots.txt` and `llms.txt`.
3. Commit and push. The Vercel project `visurus` deploys `visurus/site`.

## Config (top of `src/build.mjs`)
- `DOMAIN`: https://visurus.com (canonical, apex). `www` redirects to apex at the Vercel domain level.
- `FORM`: FormSubmit endpoint, the same one the old Vanguard Ventures site used. It forwards to ayman@vanguardservicesvc.com.
- `CALENDLY`, `EMAIL`, `LINKEDIN`.

## Redirects (`site/vercel.json`)
- `/founders` → `/accelerator` (301).
- Requests arriving with host `vanguardservicesvc.com` or `www.vanguardservicesvc.com` → `https://visurus.com/<same path>` (301), with `/founders` mapped to `/accelerator`.
  These rules only fire once those hostnames are attached to this project (see the go-live checklist).
- The contact form reads `?interest=Founder|Investor|Partner`, so old deep links still preselect the right option.

## Go-live checklist
1. DNS for visurus.com: point the nameservers to `ns1.vercel-dns.com` / `ns2.vercel-dns.com`, or set apex A records `216.150.1.1` + `216.150.16.1` and `www` CNAME `edb72f0cbe486385.vercel-dns-016.com.`
2. Confirm https://visurus.com serves the site and every page returns 200.
3. Cutover of the old domain. `vanguardservicesvc.com` is currently served by ChatGPT Sites (apex A records `172.66.3.26` and `162.159.143.30` in Vercel DNS).
   - Move `vanguardservicesvc.com` and `www.vanguardservicesvc.com` from project `vanguard-services-vc` to project `visurus`.
   - Delete the two ChatGPT Sites A records so the apex resolves to Vercel.
   - Leave `scout.vanguardservicesvc.com` on `vanguard-services-vc` (Scout Desk app). Do not touch the MX/SPF/DMARC/autodiscover records (Microsoft 365 mail).
   - Test: `curl -I https://vanguardservicesvc.com/founders` should return 301 to `https://visurus.com/accelerator`.
4. Google Search Console:
   - Add the domain property `visurus.com` (DNS TXT verification) and submit `https://visurus.com/sitemap.xml`.
   - Use Change of Address from `vanguardservicesvc.com` to `visurus.com`.
5. Keep the redirects live for at least 12 months.
6. Update the links that point to the old site: the LvlUp portfolio listing, the LinkedIn showcase page, Calendly, email signatures and the Boardy profile.

## Temporary asset proxy (fix soon)
Team photos, partner logos, the OG image and the Vanguard Services video are not in this repo yet. `site/vercel.json` rewrites any `/assets/*` path that's missing from the repo to the earlier Codex deployment (`visurus-9yfv8p2qa-frontier-alliance.vercel.app`). Copy that build's `assets/` folder (team/, partners/, video/, og-image.jpg) into `site/assets/` and delete the rewrite. Vercel can purge old deployments under its retention policy, and the images would then break.

## Still to provide
- Accelerator cohort dates, fees and terms. The site currently says these are shared during the review call.
- Confirm the investor network figure: the old site says 2,500+ on the homepage and 2,000+ on the partners page. Visurus uses 2,500+.
