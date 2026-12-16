# Sandhyāvandanam

A step-by-step guide to the daily sandhyā: what to do, what to say and what it means, one step per screen. It follows Kṛṣṇa Yajur Veda (Āpastamba) in the Smārta and Śrī Vaiṣṇava traditions, for the morning, noon and evening sandhyā.

<a href="https://apps.apple.com/app/sandhyavandanam-guide/id6839481751"><img src="docs/badges/app-store.svg" alt="Download on the App Store" height="40"></a>&nbsp;<a href="https://play.google.com/store/apps/details?id=com.pragnyalabs.sandhya"><img src="docs/badges/google-play.png" alt="Get it on Google Play" height="40"></a>

- **Website** (installable, works offline): https://sandhya.pragnyalabs.com
- **iPhone app**: [App Store](https://apps.apple.com/app/sandhyavandanam-guide/id6839481751)
- **Android app**: [Google Play](https://play.google.com/store/apps/details?id=com.pragnyalabs.sandhya)

The phone apps are the same code wrapped with Capacitor ([docs/store](docs/store/README.md)).

Free, no account, no advertising. Nothing you enter leaves your device ([privacy](https://sandhya.pragnyalabs.com/privacy)).

| Home | A step, with its picture | Mantra, meaning, chant | Reminders (app) |
|---|---|---|---|
| ![Home: the sun's path with the three sandhyās](docs/screenshots/home.png) | ![A step with its picture and instructions](docs/screenshots/perform.png) | ![A mantra with transliteration, meaning and chant button](docs/screenshots/mantra.png) | ![Daily reminder settings in the iPhone app](docs/screenshots/reminders.png) |

## Features

**The ritual**
- All three sandhyās (prātaḥ, mādhyāhnika, sāyaṃ) in two traditions; the steps, mantras, saṅkalpa and the direction to face change with your choice.
- One step per screen with numbered instructions and a line on the purpose of the step. Move with the buttons, a swipe or the arrow keys; the screen stays on.
- Pictures of the postures and hand positions for 15 kinds of step, drawn separately for each tradition (vibhūti or nāmam, the vessels in place).
- A step index for each sandhyā, to jump to any step.
- Parts that only some families do are hidden until you switch on "Optional parts".

**The text**
- Every mantra in the script you read: Devanāgarī, Tamil, Kannada, Telugu, Malayalam, Grantha or Roman (IAST), with Vedic accent marks.
- Roman transliteration and English meaning under each line; each can be switched off.
- Your name, gotra, pravara and sūtra filled into the abhivādanam (20 gotras with their pravaras built in; you can type any other).
- Optional detailed saṅkalpam with the year, ayana, ṛtu, month, pakṣa, tithi, weekday and nakṣatra, worked out on the device for your time zone or a chosen city (solar or lunar month names). The app never asks for location: it reads the phone's time zone, with one-tap zones and a searchable list in Settings.

**Chanting**
- A chant button on 220 of the 222 mantra lines. The voice is synthesised: clear syllables, but Vedic mantras in a flat tone without svaras.
- In lines with your own name or gotra the chant pauses for you to say them.
- Every step links to the same step in a recorded chant by a person.
- A Gāyatrī japa counter: the full count (108 morning, 32 noon, 64 evening), or 28 or 10.

**Day and place**
- The home screen shows the sun's path for your place, suggests the sandhyā for the time of day and marks the ones you have done.
- Today's tithi, nakṣatra and month.
- In the mobile app: a daily reminder for each sandhyā at a time you set (local notifications, no server).

**Settings**
- Tradition, script, text size, light or dark theme, what to show under each line, japa count, place, month names, reminders.
- Everything is stored on the device. The website can export and import settings as a file.

## Status

The text has been checked against the printed sources listed below (`docs/reference/source-check-2026-11-25.md`) and is still awaiting review by a knowledgeable person (`docs/REVIEW_NOTES.md`). Known gaps in the chant audio are in `docs/reference/AUDIO_GAPS.md`. See [docs/REQUIREMENTS.md](docs/REQUIREMENTS.md) for scope and decisions.

## Layout
- `app/` — the app (Vite + React + TS + Tailwind). `pnpm dev | build | test | xlit`; `pnpm ios` and `pnpm android` build the phone apps into `app/ios/` and `app/android/`.
- `docs/store/` — App Store listing text, privacy answers, icon source and build steps.
- `docs/CONTENT_GUIDE.md` — how mantras/steps are authored; `docs/REVIEW_NOTES.md` — open items for a knowledgeable reviewer.
- `docs/REQUIREMENTS.md` — product/tech decisions.
- `docs/reference/pdfs/` — source procedure texts (Kṛṣṇa Yajur Smārta & Śrī Vaiṣṇava; Śukla Yajur).
- `docs/reference/extracted/` — `pdftotext` dumps of the above.
- `docs/reference/transcripts/` — YouTube auto-captions + fetch script.

## Sources
- Pandit Sri Rama, *Kṛṣṇa & Śukla Yajur Veda Sandhyā Vandana* (srimatham.com, 2015)
- Sunder Kidambi, *Yajurveda Kālatraya Sandhyāvandanam* (prapatti.com, 2007)
- Sushil Narayanan et al., *Yajurveda Kaalai Sandhyaavandanam* (2020)
- Kaustubha Chakravarthy, *Yajurveda Sandhyavandanam – detailed procedure with illustrations* (2010)
- Anonymous, *Sandhyavandanam (Smārta, Āpastamba)*
- Videos: Soulful Mantra — *See, Learn And Perform Sandhyavandanam (Yajur–Smartha)*; Sringeri Gurubandhava — *Meaning of Sandhyavandanam Mantras* (Lalith Gannavaram)
- **Chant voice**: [Vāgdhenu](https://prathosh.in/vagdhenu/), the metre-aware Sanskrit chant synthesiser from the [Vāgbodhinī](https://prathosh.in/vagbodhini/) project by Prof. Prathosh A P (Indian Institute of Science, Bengaluru), with its Su-śrotā speech recogniser used to check every clip. Code and weights are Apache-2.0. The voice is the author's own; it is used here only to speak the mantra text, and the Vedic mantras are rendered in a flat tone because the model is not made for svara recitation.

## Deployment
Static build served by nginx on the pragnyalabs Hetzner server (`/var/www/sandhya`, HTTPS via Let's Encrypt; wildcard DNS for `*.pragnyalabs.com`).

```bash
cd app && pnpm run deploy   # test, build, rsync dist/ to the server (needs the `hetzner-agent` SSH host)
```

The site was created once with `ssh hetzner-agent 'sudo new-site sandhya /var/www/sandhya'`; redeploys only replace the files.

**Feedback form.** The in-app "Send feedback" form posts to `server/feedback.py` (Python standard library only), which files a GitHub issue labelled `feedback` plus `bug`, `enhancement` or `content`. It runs as the systemd service `sandhya-feedback` on `127.0.0.1:8060`, and nginx sends `sandhya.pragnyalabs.com/api/feedback` to it. It needs `GITHUB_TOKEN` (fine-grained, Issues: read and write on this repo only) in `~/apps/sandhya-feedback/.env`. A contact the sender adds is not put in the public issue; it is kept in `~/apps/sandhya-feedback/contacts.jsonl` on the server. The limit is 5 messages per IP per hour. Redeploy with `rsync server/feedback.py hetzner-agent:apps/sandhya-feedback/ && ssh hetzner-agent 'sudo systemctl restart sandhya-feedback'`.

## Analytics
Anonymous usage counts go to a self-hosted [Umami](https://umami.is) (dashboard at `analytics.pragnyalabs.com`; the tracker itself is served first-party from this site at `/u/p.js`, which nginx proxies to Umami) (no cookies; nothing the user types is sent). The tracker loads on the production host and, since Android 1.0.1 and iOS 1.0.1, in the store apps, which fetch it by absolute URL (`ANALYTICS` in `app/src/config.ts`; an empty `websiteId` switches it off). Every event carries Umami's `tag`: `web`, `android` or `ios`, so the dashboard can filter by platform (app events show the hostname `localhost`). Besides page views the app records four events: `begin` (kāla, tradition, script), `phase` (how far people get), `complete`, and `chant` (a chant clip played). See `app/src/lib/track.ts`.
