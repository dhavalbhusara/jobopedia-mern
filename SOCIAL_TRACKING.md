# Jobopedia social traffic tracking

Use these query parameters on the real public job URL. Preserve the job path and do not include personal information in URLs:

| Placement | utm_source | utm_medium | utm_campaign | utm_content |
| --- | --- | --- | --- | --- |
| Instagram bio | instagram | social | jobopedia_social | bio |
| Instagram Story sticker | instagram | social | jobopedia_social | story |
| LinkedIn jobs post | linkedin | social | jobopedia_social | post |
| YouTube Shorts link | youtube | social | jobopedia_social | short |
| YouTube description | youtube | social | jobopedia_social | description |
| X jobs post | x | social | jobopedia_social | post |
| WhatsApp job link | whatsapp | social | jobopedia_social | post |

In GA4, open Reports → Acquisition → Traffic acquisition and select Session source / medium. Compare sessions; use User acquisition for first-user source, not for all sessions. Use the relevant date in India Time. Realtime is useful for the initial test, not for daily totals.

Only consenting visitors on public Jobopedia.in pages are measured. Previously published untagged links may only have a referrer, and some apps strip it. Earlier visits cannot be backfilled.
