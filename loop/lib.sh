# Shared library for Ormus Solutions loops. Sourced by every run.sh.
# Not executable on its own.

set -euo pipefail
IFS=$'\n\t'

LOOPS_DIR="$HOME/loops"
LEDGER_DIR="$LOOPS_DIR/ledger"
PAUSE_FILE="$LOOPS_DIR/PAUSED"
BUDGET_CAP_USD="${LOOPS_BUDGET_CAP:-15}"
SUN_TAILSCALE_IP="YOUR_TAILSCALE_IP"

CHAT_CLAW="YOUR_NOTIFY_GROUP@g.us"   # Ormus-Claw group: system notifications
CHAT_DIEGO="YOUR_REVIEW_DM@c.us"         # Diego DM: drafts and review content

# cron strips PATH down to almost nothing; restore claude + node
export PATH="$HOME/.local/bin:/usr/local/bin:/usr/bin:/bin"

log() { printf '[%s] %s\n' "$(date '+%F %T')" "$*" >&2; }

# ---------------------------------------------------------------------------
# guard <loop-name> — returns 1 (skip) unless all run conditions hold:
#   not paused, on AC power, Sun reachable over Tailscale, budget not spent.
# ---------------------------------------------------------------------------
guard() {
    local loop="$1"

    if [[ -f "$PAUSE_FILE" ]]; then
        log "$loop: skipped (loops paused — rm $PAUSE_FILE or 'loops resume')"
        return 1
    fi

    if [[ -f /sys/class/power_supply/AC/online ]]; then
        if [[ "$(cat /sys/class/power_supply/AC/online)" != "1" ]]; then
            log "$loop: skipped (on battery)"
            return 1
        fi
    fi

    if ! ping -c1 -W3 "$SUN_TAILSCALE_IP" >/dev/null 2>&1; then
        log "$loop: skipped (Sun unreachable over Tailscale — off home mesh?)"
        return 1
    fi

    local spent
    spent=$(budget_spent_today)
    if awk -v s="$spent" -v c="$BUDGET_CAP_USD" 'BEGIN{exit !(s >= c)}'; then
        log "$loop: skipped (budget cap hit: \$$spent / \$$BUDGET_CAP_USD today)"
        return 1
    fi

    return 0
}

budget_spent_today() {
    local f="$LEDGER_DIR/$(date +%F).tsv"
    [[ -f "$f" ]] || { echo 0; return; }
    awk -F'\t' '{s+=$3} END{printf "%.4f", s+0}' "$f"
}

ledger_add() {
    local loop="$1" cost="$2"
    printf '%s\t%s\t%s\n' "$(date '+%T')" "$loop" "$cost" >> "$LEDGER_DIR/$(date +%F).tsv"
}

# ---------------------------------------------------------------------------
# run_claude <loop-name> <prompt> [extra claude args...]
# Runs claude headless, records cost in the ledger, logs full JSON,
# and prints the result text to stdout.
# ---------------------------------------------------------------------------
run_claude() {
    local loop="$1" prompt="$2"
    shift 2
    local out_json="$LOOPS_DIR/logs/$loop/$(date +%F_%H%M%S).json"
    local rc=0

    claude -p "$prompt" \
        --output-format json \
        --dangerously-skip-permissions \
        "$@" > "$out_json" 2>>"$LOOPS_DIR/logs/$loop/stderr.log" || rc=$?

    local cost result
    cost=$(jq -r '.total_cost_usd // 0' "$out_json" 2>/dev/null || echo 0)
    result=$(jq -r '.result // empty' "$out_json" 2>/dev/null || true)
    ledger_add "$loop" "$cost"
    log "$loop: claude run done (rc=$rc, cost=\$$cost, log=$out_json)"

    printf '%s' "$result"
    return "$rc"
}

# ---------------------------------------------------------------------------
# wa_send <chat_id> <message> — WhatsApp via Periskope (same path as notify.sh)
# ---------------------------------------------------------------------------
wa_send() {
    local chat_id="$1" message="$2"
    local token="${PERISKOPE_API_KEY:-}"
    if [[ -z "$token" && -f "$HOME/.claude.json" ]]; then
        token=$(jq -r '.mcpServers["periskope-whatsapp"].env.PERISKOPE_API_KEY // empty' "$HOME/.claude.json" 2>/dev/null)
    fi
    if [[ -z "$token" ]]; then
        log "wa_send: no Periskope token found, message not sent"
        return 1
    fi
    jq -nc --arg chat_id "$chat_id" --arg message "$message" \
        '{chat_id: $chat_id, message: $message}' \
    | curl -sS -m 10 -X POST "https://api.periskope.app/v1/message/send" \
        -H "Authorization: Bearer $token" \
        -H "x-phone: YOUR_PHONE" \
        -H "Content-Type: application/json" \
        -d @- >/dev/null
}
