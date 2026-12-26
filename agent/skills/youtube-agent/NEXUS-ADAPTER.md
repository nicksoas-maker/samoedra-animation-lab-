# NEXUS YouTube Agent Skills

This folder contains the upstream MIT-licensed YouTube Agent skill pack by Jake Schincariol, adapted for SAMOEDRA NEXUS.

## Included workflows
1. yt-script — hooks and spoken scripts
2. yt-package — title/thumbnail pairing
3. yt-edit — transcript-based edit decision lists
4. yt-comment — comment triage and replies
5. yt-plan — realistic weekly publishing plans
6. yt-viral — public niche/outlier research
7. yt-retention — audience-retention analysis
8. yt-shorts — repurposing long-form transcripts
9. yt-seo — descriptions, tags and search queries
10. yt-chapters — validated chapter timestamps
11. yt-audit — channel-level audit and one priority fix

## NEXUS runtime adapter
The NEXUS `app-agent` prompt has a lightweight YouTube intent detector and concise workflow guidance. Full source skill documents and helper scripts are retained here for reference.

**Runtime limitation:** Cloudflare Worker does not execute the bundled Python helper scripts. NEXUS can apply the documented workflows conversationally, but deterministic helper-script execution requires a future JavaScript/Worker-compatible port. No skill publishes or uploads content; the user remains in control.

## Attribution and license
See `LICENSE`. Original upstream project: https://github.com/Jakeschincariol/youtube-agent-skill
