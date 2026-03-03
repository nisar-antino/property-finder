import { useMemo, useState } from 'react';
import { dashboardActions } from './actions';
 
function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [loadingActionId, setLoadingActionId] = useState('');
  const [status, setStatus] = useState({
    type: 'idle',
    text: ''
  });
  const [lastRunAt, setLastRunAt] = useState('');
  const [lastActionName, setLastActionName] = useState('');
 
  const webhookActions = useMemo(
    () => dashboardActions.filter((action) => action.group === 'Trigger Webhook'),
    []
  );
 
  const runAction = async (action) => {
    if (!action || isLoading) {
      return;
    }
 
    const endpoint = action.endpoint;
    if (!endpoint) {
      setStatus({
        type: 'warning',
        text: `Endpoint missing for ${action.name}. Add it in .env.local.`
      });
      return;
    }
 
    try {
      setIsLoading(true);
      setLoadingActionId(action.id);
      setStatus({ type: 'loading', text: `Running ${action.name}...` });

      let payload;
      if (action.id === 'webhook-pre-read') {
        const docUrl =
          import.meta.env.VITE_PRE_READ_DOC_URL ||
          'https://docs.google.com/document/d/1vqzfpSJMcCAet_m83Xl4UErHvJlQIAFv-O9bY7lu-TY/edit?tab=t.0';
        if (!docUrl.trim()) {
          throw new Error('VITE_PRE_READ_DOC_URL is required for Webhook Pre-Read');
        }
        payload = {
          doc_url: docUrl.trim()
        };
      } else {
        payload = {
          action: action.id,
          source: 'property-finder-dashboard',
          triggeredAt: new Date().toISOString()
        };
      }
 
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      setLastRunAt(new Date().toLocaleString());
      setLastActionName(action.name);
      setStatus({ type: 'success', text: `${action.name} triggered successfully.` });
    } catch (error) {
      setStatus({ type: 'error', text: `${action.name} failed: ${error.message}` });
    } finally {
      setIsLoading(false);
      setLoadingActionId('');
    }
  };
 
  const renderActionCard = (action) => (
    <article key={action.id} className="action-card webhook">
      <div className="action-head">
        <span className="action-icon" aria-hidden="true">
          {action.name
            .split(' ')
            .slice(0, 2)
            .map((word) => word[0])
            .join('')}
        </span>
        <span className="action-badge webhook">WEBHOOK</span>
      </div>
      <h3>{action.name}</h3>
      <p>{action.description}</p>
      <button
        className="card-btn"
        type="button"
        onClick={() => runAction(action)}
        disabled={isLoading}
      >
        {isLoading && loadingActionId === action.id ? 'Running...' : 'Run Flow'}
      </button>
    </article>
  );
 
  return (
    <div className="app-shell">
      <main className="dashboard-shell">
        <header className="topbar">
          <div>
            <p className="welcome">Welcome, Agent</p>
            <h1>Property Finder Ops</h1>
          </div>
          <span className="avatar" aria-hidden="true">
            PF
          </span>
        </header>
 
        <section className="content-section">
          <div className="section-head">
            <h2>Core Automations</h2>
          </div>
          <div className={`cards-grid ${webhookActions.length === 1 ? 'single-card' : ''}`}>
            {webhookActions.map((action) => renderActionCard(action))}
          </div>
        </section>
 
        <section className="activity-card">
          <h2>Recent Activity</h2>
          {status.text ? (
            <p className={`status-line status-${status.type}`}>{status.text}</p>
          ) : (
            <p className="muted">No runs yet. Trigger an automation to log activity.</p>
          )}
          {lastRunAt && (
            <p className="muted">
              Last run: {lastActionName} · {lastRunAt}
            </p>
          )}
        </section>
      </main>
    </div>
  );
}
 
export default App;
