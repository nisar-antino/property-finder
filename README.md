# Property Finder Dashboard

Minimal React dashboard to trigger your n8n workflow actions.

## Sidebar options included

- Trigger Webhook
  - Webhook Pre-Read
  - Webhook Extract Actions
- Schedule Task
  - Schedule Wed 8AM Reminder
  - Schedule Follow-up

## Setup

1. Install dependencies:
   - `npm install`
2. Create `.env.local` from `.env.example` and set your n8n webhook URLs:

```env
VITE_WEBHOOK_PRE_READ_URL=https://your-n8n-url/webhook/...
VITE_WEBHOOK_EXTRACT_ACTIONS_URL=https://your-n8n-url/webhook/...
VITE_SCHEDULE_WED_8AM_URL=https://your-n8n-url/webhook/...
VITE_SCHEDULE_FOLLOW_UP_URL=https://your-n8n-url/webhook/...
```

3. Start app:
   - `npm run dev`

## Behavior

- Clicking any sidebar option immediately sends a `POST` request to the mapped endpoint.
- The center panel shows selected action and latest success/failure status.
