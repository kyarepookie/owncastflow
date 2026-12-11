# OWNCASTFLOW — streaming dashboard starter

A responsive dark-purple creator dashboard prototype for managing 24/7 livestream projects.

## Run it locally

No build tools or package installation are required.

1. Download and unzip this folder.
2. Open `index.html` in a modern browser.
3. Try the navigation, create-stream dialog, library search, and video upload preview.

For a local web server (optional):

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploy free as a static website

You can publish this folder using GitHub Pages or a static hosting service such as Vercel. Upload the files in this folder as the project root. No environment variables are needed for this front-end demo.

## What works now

- Responsive dashboard and navigation
- Create and display demo stream slots
- Search the sample video library
- Select local video files for a browser-only library preview
- Sample analytics, settings UI, destination instructions, and plan page

## Important: what is not connected yet

This is a front-end prototype, not a live 24/7 streaming service. The stream cards and analytics are demo data. Uploads are only represented in the current browser session; files are not uploaded to cloud storage. The YouTube destination is informational only. No real stream starts when you click the controls.

A real production service needs a secure backend and a separate always-on media worker (typically FFmpeg) that pulls authorized media and pushes it to YouTube Live. The worker must run on a server with sufficient bandwidth/compute. Free static hosting does not provide unlimited 24/7 video processing, and free-tier quotas can stop or sleep workloads.

## Security requirements before real users

- Use OAuth with Google's official APIs where possible.
- Never ask users to paste passwords or expose YouTube stream keys in browser JavaScript.
- Keep API secrets and stream keys server-side; encrypt sensitive credentials at rest.
- Add authentication, per-user authorization, upload validation, file-size limits, rate limits, and audit logs.
- Do not advertise a stream as live until the media worker confirms that it is actually broadcasting.
- Check YouTube's current policies, API terms, and music/video rights before launching.

## Suggested production architecture

- Frontend: this dashboard, later migrated to a framework such as Next.js.
- Authentication/database: Supabase Auth + Postgres with row-level security.
- Media storage: object storage with upload limits and signed URLs.
- Control API: authenticated server endpoints to create/stop jobs.
- Streaming worker: isolated FFmpeg process/container per authorized stream, with health checks and restart limits.
- Queue/scheduler: a job queue for scheduling and monitoring broadcasts.

Do not run an always-on FFmpeg worker inside a free static hosting function. That is not a supported or reliable deployment model.
