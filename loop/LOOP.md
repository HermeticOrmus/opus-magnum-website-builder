# The loop, stage by stage

`builder.sh` turns one prospect domain into a live demo site. It is queue-driven (one domain per run, empty queue is a free no-op) and idempotent per prospect (re-running a domain replaces its demo in place). An AI model is used only for judgment; every infrastructure step is plain shell so the whole run is auditable.

## Stages

1. **Guard.** Skip the run unless conditions hold: not paused, on AC power, on the mesh, and under the daily budget cap. Defined in `lib.sh`.

2. **Auto-feed.** Pull the upstream audit list and surface prospects that have been audited but not yet built. A human vetoes-in by moving one into the queue — the queue is the human gate on what gets a site.

3. **Pop the queue.** Take the next domain; derive a deterministic slug (first label) used for the subdomain, repo, and Vercel project.

4. **Pull the audit.** Fetch the prospect's AI-search audit + any prior outreach draft from the upstream host (best-effort; the build proceeds without it).

5. **Generate (AI judgment, one call).** A headless model reads the live site and the audit, then writes four files: a `site.config.ts` (the entire site as typed data — archetype, brand palette, content, GEO `llms.txt`, and a `proposal` block), a strategy document, a draft outreach kit, and a metadata file. It also downloads the business's real images. It never deploys or sends anything.

6. **Enforce contrast.** `enforce_contrast.py` checks the chosen ink/paper colors against WCAG AA and rewrites the text color if it falls short. Body text is never shipped illegible.

7. **Scaffold.** Copy the template, drop in the generated config and the pulled images. Excludes dev-only assets so each site carries only the prospect's own content.

8. **Build locally.** Fail fast here, before any cloud resource is created.

9. **GitHub.** Create a private repo and push (via the REST API + token-in-remote — robust to a broken local CLI).

10. **Deploy.** Create a Vercel project, deploy, attach `slug.your-domain.com`, and create the per-project Cloudflare CNAME (DNS-only, so the certificate issues cleanly).

11. **Verify.** Poll the live URL until it serves, resolving through public DNS (a local resolver negative-caches a brand-new subdomain and would report it down). Assert the page reflects the business and carries the signature.

12. **Visual QA.** Screenshot the live site with headless Chrome and run a second model call that audits the screenshot against an anti-template checklist: does it look designed, did images load, is anything broken or off-brand. The verdict (pass or a specific flag) goes into the digest.

13. **Finalize.** Write the strategy and outreach kit to disk and send a human a digest with the live link, the `/proposal` link, the archetype, the QA verdict, and the outreach draft. The outreach is never sent automatically.

## The one rule, encoded

The generation prompt forbids the model from sending anything, and the script only ever notifies the operator's own review channel. A demo going live is automatic; reaching out to the business is always a human decision.

## Adapting it

Replace the `YOUR_*` placeholders (Vercel team, Cloudflare zone, domain, GitHub user, phone, notification targets) and point `lib.sh` at your own notification transport. The shape — cron → script → budget guard → headless model → ledger → notification — is a generic substrate for autonomous, budget-bounded background work; the website builder is one application of it.
