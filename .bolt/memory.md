# Project memory

## Product intent & audience

- **ThreatLens**: AI-assisted cybersecurity diagnosis & recovery assistant for everyday (non-technical) internet users.
- Users describe unusual device/browser/account activity; app identifies likely threats (malware, phishing, ransomware, browser hijacking, account compromise, stalkerware), severity, immediate safety measures, and step-by-step recovery.
- Includes a suspicious URL scanner (heuristic-based: fake brand domains, raw IPs, shorteners, urgency keywords, lookalike characters) with risk score + plain-language explanations.
- Built as a working prototype with real recovery content; positioned as self-help, not professional security — disclaimer shown in-app.

## Brand personality & voice

- Calm, trustworthy, plain-language security guidance; empowers novices without fear-mongering.
- "Security ops" aesthetic: professional, competent, protective.
- Safety-first framing where needed (e.g., stalkerware removal can alert installer — guidance prioritizes user safety).

## Visual design & UX direction

- Dark, security-ops style interface (inferred project direction).
- Tailwind CSS classes + lucide-react icons (lucide used for logos too, per `.bolt/prompt` global instructions).
- Flows: diagnosis wizard (free-text symptom description → affected-area selection: computer/phone/browser/account/network → follow-up questions → report), URL scanner panel, threat library (six guides), saved report history.
- Diagnosis report: confidence score, matched warning signs, "do this right now" section, numbered recovery steps, prevention tips, downloadable report.

## Decisions, constraints & rationale

- Stack: Vite + React, JSX, Tailwind, lucide-react; `@/` path alias for imports (per `.bolt/prompt`).
- No sign-in by design; single-tenant prototype with open Supabase policies so reports work without auth. Report history saved in a database table (Supabase) — revisit/delete supported.
- Diagnosis is pattern-based (matching against a curated threat knowledge base with full recovery procedures), not ML — intentional prototype approach.
- URL scanning uses local heuristics, no external API.
- Keep auth requirements and secure-storage references in mind if the project evolves past the prototype stage; never hardcode credentials/tokens.

## Open questions & assumptions

- Assumed single-user/no-auth is acceptable for the prototype; real deployment would need authentication and per-user data isolation.
- Threat knowledge base (six core threats) may need expansion (e.g., SIM swapping, IoT compromise).
- Open: whether URL scanner should later use a live threat-intel API vs. staying heuristic-only.
- Open: downloadable report format/sharing scope beyond local download.