#!/usr/bin/env bash
# atelier — the Opus Magnum Automatic Website Builder loop.
# Turns one GEO-audited prospect into a free, GEO-optimized demo site (live under
# *.your-domain.com, opus-designed archetype + ui-synth-hardened) plus a strategy
# doc, a /proposal sales page, and a DRAFT outreach kit.
# claude does the judgment (content, strategy, copy, palette, archetype, imagery);
# this script does the mechanics (scaffold, GitHub, Vercel, Cloudflare, verify, QA).
# Outreach is DRAFTED ONLY — never sent. One prospect per run, queue-driven.
source "$(dirname "$0")/lib.sh"

guard atelier || exit 0

# --- config ---------------------------------------------------------------
ATELIER="$HOME/loops/atelier"
TEMPLATE="$HOME/projects/ormus-demo-template"
QUEUE="$ATELIER/queue.txt"
DONE="$ATELIER/done.txt"
FAILED="$ATELIER/failed.txt"

VERCEL_TEAM="YOUR_VERCEL_TEAM_ID"   # ormus-solutions
CF_ZONE="YOUR_CLOUDFLARE_ZONE_ID"    # your-domain.com
APEX="your-domain.com"

VTOKEN="${VERCEL_TOKEN:?set VERCEL_TOKEN}"
CF_TOKEN="${CLOUDFLARE_TOKEN:?set CLOUDFLARE_TOKEN}"
export GH_TOKEN="${GH_TOKEN:?set GH_TOKEN (GitHub PAT with repo scope)}"

# --- geo auto-feed: surface audited prospects not yet built ---------------
# Pull geo's done.txt from Prometheus and list prospects that have been audited
# but not yet built/queued/failed here. Ormus vetoes-in by adding to queue.txt.
CANDIDATES=""
refresh_candidates() {
    local geodone seen
    geodone=$(mktemp); seen=$(mktemp)
    if ! scp -o ConnectTimeout=10 "YOUR_PROSPECT_HOST:~/loops/geo/done.txt" "$geodone" 2>/dev/null; then
        rm -f "$geodone" "$seen"; return
    fi
    { awk '{print $2}' "$DONE" 2>/dev/null; awk '{print $2}' "$FAILED" 2>/dev/null; \
      grep -ve '^[[:space:]]*$' -e '^#' "$QUEUE" 2>/dev/null; } \
        | sed -E 's#https?://##; s#/.*##; s#^www\.##' | sort -u > "$seen" || true
    awk '{print $2}' "$geodone" | sed -E 's#https?://##; s#/.*##; s#^www\.##' | sort -u \
        | grep -vxF -f "$seen" > "$ATELIER/candidates.txt" 2>/dev/null || true
    CANDIDATES=$(head -8 "$ATELIER/candidates.txt" 2>/dev/null | paste -sd' ' - || true)
    rm -f "$geodone" "$seen"
}
refresh_candidates

# --- input: next prospect (bare domain) -----------------------------------
TARGET=$(grep -m1 -ve '^\s*$' -e '^#' "$QUEUE" 2>/dev/null || true)
if [[ -z "$TARGET" ]]; then
    if [[ -n "$CANDIDATES" ]]; then
        wa_send "$CHAT_DIEGO" "atelier: queue empty. Audited prospects ready to build (add to ~/loops/atelier/queue.txt to veto-in): $CANDIDATES" || true
    fi
    log "atelier: queue empty, nothing to do"
    exit 0
fi
DOMAIN=$(echo "$TARGET" | awk '{print $1}' | sed -E 's|https?://||; s|/.*||; s|^www\.||')
SLUG=$(echo "$DOMAIN" | cut -d. -f1 | tr '[:upper:]' '[:lower:]' | tr -cd 'a-z0-9-')
log "atelier: building demo for $DOMAIN (slug=$SLUG)"

OUTDIR="$ATELIER/work/$SLUG"
SITE="$OUTDIR/site"
mkdir -p "$OUTDIR/inputs" "$OUTDIR/img"

fail() {  # fail "<reason>" — record, notify Ormus-Claw, leave queue+workdir for debug
    local reason="$1"
    log "atelier: FAILED $DOMAIN — $reason"
    printf '%s\t%s\t%s\n' "$(date +%F)" "$DOMAIN" "$reason" >> "$FAILED"
    grep -vxF "$TARGET" "$QUEUE" > "$QUEUE.tmp" && mv "$QUEUE.tmp" "$QUEUE"
    wa_send "$CHAT_CLAW" "atelier: $DOMAIN build failed — $reason. Workdir: ~/loops/atelier/work/$SLUG/ on Sun; log ~/loops/logs/atelier/" || true
    exit 0
}

# Deterministic per prospect: same domain -> same subdomain/repo/project, so a
# re-run REPLACES that prospect's demo in place rather than spawning slug-2.
# (First-label collisions between two different prospects are rare; handle by
# hand if one ever occurs.)
pick_host() { echo "$1"; }

# --- 1. pull the GEO audit + outreach draft from Prometheus ---------------
scp -o ConnectTimeout=10 -r "YOUR_PROSPECT_HOST:~/loops/geo/reports/$DOMAIN/." "$OUTDIR/inputs/" 2>/dev/null || \
    log "atelier: warn — no geo report dir for $DOMAIN on Prometheus (continuing without)"
scp -o ConnectTimeout=10 "YOUR_PROSPECT_HOST:~/loops/geo/drafts/$DOMAIN.md" "$OUTDIR/inputs/outreach-draft.md" 2>/dev/null || \
    log "atelier: warn — no geo outreach draft for $DOMAIN (continuing)"

# --- 2. claude: content + strategy + kit + proposal + heavy decision ------
PROMPT="You are the content+strategy engine for Ormus Solutions' free-demo-site program. We build a free, GEO-optimized demo website for a Panama small business, then offer it to them as a gift that opens future collaboration.

Prospect domain: $DOMAIN  (their CURRENT live site — fetch it for real content, brand, colors, services)
GEO audit + prior outreach draft for this prospect are in: $OUTDIR/inputs/  (read every file there if present)

Produce EXACTLY these files (absolute paths), nothing else:

A) $OUTDIR/site.config.ts — TypeScript matching this EXACT contract (the demo template consumes only this file):

export type SiteConfig = {
  lang: 'es' | 'en'
  archetype: 'clinic' | 'professional' | 'hospitality' | 'retail' | 'trades'
  business: { name: string; legalName?: string; tagline: string; description: string; foundedYear?: number }
  brand: { primary: string; accent: string; ink: string; paper: string }   // hex; primary/accent = prospect's REAL brand colors; ink/paper MUST pass WCAG AA contrast (>=4.5:1)
  contact: { phone?: string; whatsapp?: string; email?: string; address?: string; mapUrl?: string; hours?: string }
  services: { title: string; description: string }[]
  about: { heading: string; body: string; highlights?: string[] }
  cta: { heading: string; body: string; buttonLabel: string; buttonHref: string }
  seo: { title: string; description: string; keywords: string[]; canonical?: string }
  schema: { type: 'LocalBusiness'|'ProfessionalService'|'MedicalBusiness'|'VeterinaryCare'|'Store'|'Restaurant'|'Organization'; priceRange?: string; areaServed?: string; sameAs?: string[] }
  geo: { llmsTxt: string }
  noindex: boolean
  media?: { logo?: {src;alt;width?;height?}; hero?: {src;alt;focalPoint?:'top'|'center'|'bottom'}; gallery?: {src;alt;caption?}[] }
  testimonials?: {quote;author;role?;avatarSrc?}[]
  stats?: {value;label}[]
  credentials?: {title;issuingBody?;year?}[]            // clinic, professional
  team?: {name;role;bio?;photoSrc?}[]                   // clinic, professional
  menu?: {category;items:{name;description?;price?}[]}[] // hospitality
  reservationUrl?: string                               // hospitality
  products?: {name;description?;price?;imageSrc?;imageAlt?;category?}[]  // retail
  catalogUrl?: string                                   // retail
  proposal?: { summary: string; improvements: { title: string; detail: string }[] }  // powers the /proposal sales page
}
export const siteConfig: SiteConfig = { ... }

Rules for site.config.ts:
- archetype: pick by sector — clinic = medical/dental/vet; professional = CPA/legal/consulting/B2B services; hospitality = restaurant/hotel/cafe/tourism; retail = shop/store/products; trades = home/field services (plumber, electrician, contractor, HVAC/AC, mechanic, cleaning, landscaping, handyman, locksmith, pest control).
- schema.type: match the sector (clinic → MedicalBusiness or VeterinaryCare; professional → ProfessionalService; hospitality → Restaurant; retail → Store; trades → LocalBusiness).
- lang: match the prospect's site (Panama → usually 'es').
- Real content only: pull the actual name, services, story, NAP from their live site. Never fabricate contact details — omit a field instead.
- brand.primary/accent: extract their REAL brand colors; ink/paper readable with WCAG AA contrast (>=4.5:1).
- Fill the archetype-relevant optional blocks from REAL site material where available (clinic/professional → credentials, team, stats; hospitality → menu, gallery, reservationUrl; retail → products, catalogUrl). Omit any block you cannot fill from real content — components hide gracefully.
- proposal: ALWAYS fill it. summary = 2-3 sentences on what this free demo is and why it helps them. improvements[] = the concrete GEO/visibility/UX gaps from the audit that this demo already fixes (each: short title + one-sentence detail). This powers the /proposal sales page linked in the outreach.
- seo.canonical: 'https://$SLUG.$APEX'
- geo.llmsTxt: a complete, valid llms.txt body (H1 business name, blockquote summary, sections, key links).
- noindex: true.

IMAGERY — pull the prospect's REAL images (their site, not stock):
- Find their logo and best photos (hero, gallery, product shots) on their live site.
- Download each into $OUTDIR/img/ with curl, e.g.: curl -sSL --max-time 20 -o $OUTDIR/img/hero.jpg '<url>'  (match extension: .svg/.png/.jpg).
- Verify each downloaded file exists and is non-empty before referencing it.
- In media (and product imageSrc / team photoSrc), reference ONLY successfully-downloaded images as '/img/<filename>'. NEVER reference an image you did not download — the template has tasteful per-archetype fallbacks, so a sparse prospect still looks intentional.
- Give every image accurate, descriptive alt text in the site language.

B) $OUTDIR/strategy.md — the business case: positioning, the specific GEO/SEO gaps from the audit that this demo already fixes (schema, llms.txt, crawler access, structure), target keywords, and why this earns the conversation. Grounded in the audit findings, concrete, no hype.

C) $OUTDIR/kit.md — the outreach communication kit, DRAFT ONLY:
   - A WhatsApp message in the site's language, 4-7 sentences: lead with 2-3 concrete audit findings (with the real numbers), state you have already BUILT them a free improved version, that it is live and theirs to keep, and open the door to future collaboration. No emojis, no hype, warm and direct.
   - A one-line opener/subject.
   - One short follow-up message for no-reply.

D) $OUTDIR/meta.json — exactly: {\"heavy\": <true|false>, \"businessName\": \"...\", \"lang\": \"es|en\", \"schemaType\": \"...\", \"archetype\": \"...\", \"heavyReason\": \"...\"}
   heavy = true ONLY if the business genuinely needs dynamic/DB-backed features (online booking, real-time inventory/catalog, accounts/login, payments). A brochure/marketing site is heavy=false. heavyReason: one sentence.

Do NOT send any messages, emails, or external communications. Do NOT run git, vercel, or any deploy. Write the files, download images into $OUTDIR/img/, and give a 2-line final summary (business name + archetype + heavy yes/no). Files + image downloads only."

SUMMARY=$(run_claude atelier "$PROMPT") || true

# --- 3. validate claude output --------------------------------------------
[[ -f "$OUTDIR/site.config.ts" ]] || fail "claude did not produce site.config.ts"
grep -q "siteConfig" "$OUTDIR/site.config.ts" || fail "site.config.ts missing siteConfig export"
[[ -f "$OUTDIR/meta.json" ]] || fail "claude did not produce meta.json"
HEAVY=$(jq -r '.heavy // false' "$OUTDIR/meta.json" 2>/dev/null || echo false)
BIZ=$(jq -r '.businessName // empty' "$OUTDIR/meta.json" 2>/dev/null || echo "$DOMAIN")
HEAVY_REASON=$(jq -r '.heavyReason // empty' "$OUTDIR/meta.json" 2>/dev/null || true)
ARCH=$(jq -r '.archetype // "n/a"' "$OUTDIR/meta.json" 2>/dev/null || echo "n/a")

# enforce WCAG AA body-text contrast (auto-fix ink vs paper if it falls short)
CONTRAST_MSG=$(python3 "$ATELIER/enforce_contrast.py" "$OUTDIR/site.config.ts" 2>/dev/null || true)
[[ -n "$CONTRAST_MSG" ]] && log "atelier: $CONTRAST_MSG"

# --- 4. scaffold standalone site from the template ------------------------
# Exclude dev-only dirs and the showcase placeholder images — generated sites
# carry ONLY the prospect's own pulled images.
rm -rf "$SITE"; mkdir -p "$SITE"
rsync -a --exclude node_modules --exclude .next --exclude .vercel --exclude .git \
    --exclude 'public/img' --exclude examples --exclude docs \
    "$TEMPLATE/." "$SITE/" || fail "template rsync failed"
cp "$OUTDIR/site.config.ts" "$SITE/site.config.ts"
mkdir -p "$SITE/public/img"
cp "$OUTDIR"/img/* "$SITE/public/img/" 2>/dev/null || true

# --- 5. build locally (fail fast before touching any cloud resource) ------
( cd "$SITE" && npm install --no-audit --no-fund >"$OUTDIR/install.log" 2>&1 ) || fail "npm install failed (see work/$SLUG/install.log)"
( cd "$SITE" && npm run build >"$OUTDIR/build.log" 2>&1 ) || fail "npm run build failed (see work/$SLUG/build.log)"
log "atelier: local build OK for $SLUG"

HOST_LABEL=$(pick_host "$SLUG")
HOST="$HOST_LABEL.$APEX"

# --- 6. GitHub: standalone private repo, handoff-ready --------------------
REPO="ormus-demo-$HOST_LABEL"
(
  cd "$SITE"
  git init -q -b main
  git add -A
  git -c user.name="Ormus Solutions" -c user.email="you@example.com" \
      commit -q -m "feat: free GEO-optimized demo site for $BIZ" || true
) || fail "git init/commit failed"
# REST API (gh CLI keyring is broken on this box) — idempotent: ignore "exists"
curl -sS -X POST https://api.github.com/user/repos \
    -H "Authorization: token $GH_TOKEN" -H "Accept: application/vnd.github+json" \
    -d "{\"name\":\"$REPO\",\"private\":true,\"description\":\"Free GEO-optimized demo site by Ormus Solutions\"}" \
    >/dev/null 2>&1 || true
(
  cd "$SITE"
  git remote remove origin 2>/dev/null || true
  git remote add origin "https://YOUR_GITHUB_USER:$GH_TOKEN@github.com/YOUR_GITHUB_USER/$REPO.git"
  git push -u origin main --force >/dev/null 2>&1
  git remote set-url origin "https://github.com/YOUR_GITHUB_USER/$REPO.git"   # drop token from .git/config
) || fail "github push failed"
log "atelier: pushed $REPO"

# --- 7. heavy → flag for manual Supabase wiring (not auto-provisioned) -----
# v1 ships the brochure demo for everyone; dynamic/Supabase builds are a
# deliberate follow-up on conversion (free-tier project limits + the template
# is static), so we surface the need rather than reserve an unused project.

# --- 8. Vercel project + deploy -------------------------------------------
PRJ=$(curl -sS -X POST "https://api.vercel.com/v11/projects?teamId=$VERCEL_TEAM" \
    -H "Authorization: Bearer $VTOKEN" -H "Content-Type: application/json" \
    -d "{\"name\":\"$REPO\",\"framework\":\"nextjs\"}" | jq -r '.id // empty')
if [[ -z "$PRJ" ]]; then
    PRJ=$(curl -sS "https://api.vercel.com/v9/projects/$REPO?teamId=$VERCEL_TEAM" \
        -H "Authorization: Bearer $VTOKEN" | jq -r '.id // empty')
fi
[[ -n "$PRJ" ]] || fail "could not create/find Vercel project"
DEPLOY=$( cd "$SITE" && VERCEL_ORG_ID="$VERCEL_TEAM" VERCEL_PROJECT_ID="$PRJ" \
    vercel deploy --prod --yes --token "$VTOKEN" 2>"$OUTDIR/deploy.log" | tail -1 )
log "atelier: deployed ($DEPLOY)"

# attach the custom subdomain
curl -sS -X POST "https://api.vercel.com/v10/projects/$PRJ/domains?teamId=$VERCEL_TEAM" \
    -H "Authorization: Bearer $VTOKEN" -H "Content-Type: application/json" \
    -d "{\"name\":\"$HOST\"}" >/dev/null 2>&1 || true

# per-project recommended CNAME (rank 1) — never the generic 76.76.21.21 A record
CNAME_TARGET=$(curl -sS "https://api.vercel.com/v6/domains/$HOST/config?teamId=$VERCEL_TEAM" \
    -H "Authorization: Bearer $VTOKEN" | jq -r '.recommendedCNAME[0].value // "cname.vercel-dns.com"' | sed 's/\.$//')
curl -sS -X POST "https://api.cloudflare.com/client/v4/zones/$CF_ZONE/dns_records" \
    -H "Authorization: Bearer $CF_TOKEN" -H "Content-Type: application/json" \
    -d "{\"type\":\"CNAME\",\"name\":\"$HOST_LABEL\",\"content\":\"$CNAME_TARGET\",\"ttl\":300,\"proxied\":false}" >/dev/null 2>&1 || true
log "atelier: DNS $HOST -> $CNAME_TARGET"

# --- 9. verify (4-check: live 200, content reflects business, signature) --
# Resolve via PUBLIC DNS: Sun's local resolver negative-caches a brand-new
# subdomain (NXDOMAIN) for minutes, so a local-resolver curl reports 000 even
# when the site is live. Always curl against the public-resolved IP.
URL="https://$HOST"
CODE=000; IP=""
RESOLVE_OPT=()
for i in $(seq 1 30); do   # up to ~5 min: fresh-domain TLS cert issuance can lag DNS
    IP=$(dig +short "$HOST" @1.1.1.1 2>/dev/null | grep -E '^[0-9]' | tail -1 || true)
    RESOLVE_OPT=(); [[ -n "$IP" ]] && RESOLVE_OPT=(--resolve "$HOST:443:$IP")
    CODE=$(curl -sS -o /dev/null -w "%{http_code}" --max-time 10 "${RESOLVE_OPT[@]}" "$URL" 2>/dev/null || true)
    [[ -z "$CODE" ]] && CODE=000
    [[ "$CODE" == "200" ]] && break
    sleep 10
done
HTML=$(curl -sS --max-time 15 "${RESOLVE_OPT[@]}" "$URL" 2>/dev/null || true)
SIG_OK=$(echo "$HTML" | grep -qE "Dise.ado por Ormus Solutions|Designed by Ormus Solutions" && echo yes || echo no)
BIZ_OK=$(echo "$HTML" | grep -qiF "$(echo "$BIZ" | cut -d' ' -f1)" && echo yes || echo no)
log "atelier: verify $URL code=$CODE signature=$SIG_OK business=$BIZ_OK"

# --- 9b. visual QA gate: screenshot the live site + opus/ui-synth audit ----
# Folds the manual "look at it" check into the loop. Headless Chrome via the
# public-resolved IP (Sun's local resolver negative-caches fresh subdomains).
QA_VERDICT="skipped"; QA_NOTES=""
if [[ "$CODE" == "200" ]] && command -v google-chrome >/dev/null 2>&1; then
    IP=$(dig +short "$HOST" @1.1.1.1 2>/dev/null | grep -E '^[0-9]' | tail -1 || true)
    SHOT="$OUTDIR/preview.png"
    if [[ -n "$IP" ]]; then
        google-chrome --headless=new --no-sandbox --disable-gpu --hide-scrollbars \
            --host-resolver-rules="MAP $HOST $IP" \
            --window-size=1440,2400 --virtual-time-budget=8000 \
            --screenshot="$SHOT" "$URL" >/dev/null 2>&1 || true
    fi
    if [[ -s "$SHOT" ]]; then
        QPROMPT="Read the screenshot at $SHOT — a freshly built demo website for $BIZ ($ARCH archetype). Audit it as a senior designer:
- Does it look like a real, professionally designed site (not a generic AI template)? opus anti-vibecode: no centered-hero-gradient cliche, distinctive type, real layout, not motionless.
- Did images load (no broken/empty image boxes)? Is the above-the-fold content visible (no blank/faded hero from a reveal flash)?
- Does it visibly reflect THIS business ($BIZ)? Is text legible (contrast)? Any obvious layout break, overflow, or overlap?
Reply with ONE line only: 'PASS' if client-ready, or 'FLAG: <specific issues>' if not. Read the image file first."
        QA_RAW=$(run_claude atelier "$QPROMPT" 2>/dev/null || true)
        if echo "$QA_RAW" | grep -qiE '(^|[^a-z])PASS'; then
            QA_VERDICT="PASS"
        elif echo "$QA_RAW" | grep -qiE 'FLAG'; then
            QA_VERDICT="FLAG"
            QA_NOTES=$(echo "$QA_RAW" | tr '\n' ' ' | sed -E 's/.*FLAG:?//I' | cut -c1-300)
        else
            QA_VERDICT="unclear"; QA_NOTES=$(echo "$QA_RAW" | tr '\n' ' ' | cut -c1-200)
        fi
    fi
fi
log "atelier: visual QA = $QA_VERDICT $QA_NOTES"

# --- 10. finalize: strategy + kit on disk, draft digest to Diego ----------
cp "$OUTDIR/strategy.md" "$ATELIER/strategies/$HOST_LABEL.md" 2>/dev/null || true
{
    echo "# Outreach kit — $BIZ ($DOMAIN)"
    echo "Demo: $URL"
    echo "Proposal: $URL/proposal"
    echo "Repo: https://github.com/YOUR_GITHUB_USER/$REPO  (private)"
    echo
    cat "$OUTDIR/kit.md" 2>/dev/null || echo "(kit.md missing)"
} > "$ATELIER/kits/$HOST_LABEL.md"

grep -vxF "$TARGET" "$QUEUE" > "$QUEUE.tmp" && mv "$QUEUE.tmp" "$QUEUE"
printf '%s\t%s\t%s\n' "$(date +%F)" "$DOMAIN" "$URL" >> "$DONE"

HEAVY_LINE=""
[[ "$HEAVY" == "true" ]] && HEAVY_LINE="
NOTE: flagged HEAVY — $HEAVY_REASON. Brochure demo shipped; dynamic/Supabase build is a follow-up on conversion."
QA_LINE=""
[[ "$QA_VERDICT" == "PASS" ]] && QA_LINE="
Visual QA: PASS"
[[ "$QA_VERDICT" == "FLAG" ]] && QA_LINE="
Visual QA: FLAG — $QA_NOTES (review the look before sending)"
CAND_LINE=""
[[ -n "$CANDIDATES" ]] && CAND_LINE="
Candidates waiting: $CANDIDATES"

if [[ "$CODE" == "200" && "$SIG_OK" == "yes" ]]; then
    wa_send "$CHAT_DIEGO" "atelier: demo live for $BIZ ($DOMAIN)
$URL
Proposal: $URL/proposal
Archetype: $ARCH${QA_LINE}
Repo: YOUR_GITHUB_USER/$REPO (private)
Strategy: ~/loops/atelier/strategies/$HOST_LABEL.md
Outreach DRAFT (review + send by hand): ~/loops/atelier/kits/$HOST_LABEL.md${HEAVY_LINE}${CAND_LINE}

$SUMMARY" || true
else
    wa_send "$CHAT_CLAW" "atelier: $DOMAIN deployed but verify weak (code=$CODE sig=$SIG_OK biz=$BIZ_OK qa=$QA_VERDICT) — check $URL and ~/loops/atelier/work/$SLUG/" || true
fi
