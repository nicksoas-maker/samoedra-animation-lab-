# NEXUS YouTube Agent — Primary Skill Pack

The only active YouTube-specific skill pack for NEXUS is the 11-skill package in this folder, based on the supplied YouTube Agent archive.

## Active workflows
1. yt-script — hooks and spoken scripts
2. yt-package — title and thumbnail packaging
3. yt-edit — transcript-based edit decision lists
4. yt-comment — comment triage and replies
5. yt-plan — realistic publishing plans
6. yt-viral — public niche and outlier research
7. yt-retention — audience-retention analysis
8. yt-shorts — long-form repurposing
9. yt-seo — descriptions, tags and search queries
10. yt-chapters — chapter timestamps
11. yt-audit — channel audit and prioritized recommendations

## Runtime
NEXUS `app-agent` detects YouTube-related requests and applies the corresponding workflow guidance. The original skill documents and helper scripts are retained here. Python helper scripts are reference assets and are not executed by the Cloudflare Worker.

No automatic publishing, YouTube Studio access, or video rendering/editing is claimed. Those actions require separate supported integrations and user authorization.

## Scope decision
The previous standalone `youtube-production.md` skill is retired from the active skill set. General NEXUS capabilities such as Voice Over, image generation, and video editing remain separate and unchanged.

## Attribution
Original upstream package: https://github.com/Jakeschincariol/youtube-agent-skill
See `LICENSE` for the package license.
