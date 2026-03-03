export const dashboardActions = [
  {
    id: 'webhook-pre-read',
    group: 'Trigger Webhook',
    name: 'Webhook Pre-Read',
    description: 'Starts the pre-read flow for incoming webhook data.',
    endpoint: import.meta.env.VITE_WEBHOOK_PRE_READ_URL
  }
];
