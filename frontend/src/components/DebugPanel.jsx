export default function DebugPanel({ preferences, events }) {
  const formatScore = (val) => {
    if (val === 0) return '0.00';
    return val > 0 ? `+${val.toFixed(2)}` : val.toFixed(2);
  };

  const getScoreClass = (val) => {
    if (val > 0) return 'positive';
    if (val < 0) return 'negative';
    return 'zero';
  };

  const formatTimestamp = (ts) => {
    const date = new Date(ts);
    return date.toLocaleTimeString();
  };

  const renderPreferenceGroup = (title, data) => (
    <div className="preference-group">
      <h4>{title}</h4>
      {Object.entries(data || {}).map(([key, value]) => (
        <div key={key} className="preference-item">
          <span>{key}</span>
          <span className={`preference-value ${getScoreClass(value)}`}>
            {formatScore(value)}
          </span>
        </div>
      ))}
    </div>
  );

  return (
    <aside className="debug-panel">
      <div className="debug-section">
        <h3>Preference Scores</h3>
        {preferences && (
          <>
            {renderPreferenceGroup('Category', preferences.category)}
            {renderPreferenceGroup('Length', preferences.length)}
            {renderPreferenceGroup('Time of Day', preferences.timeOfDay)}
          </>
        )}
      </div>

      <div className="debug-section">
        <h3>Recent Events</h3>
        {events.length === 0 ? (
          <div className="event-item">No events yet</div>
        ) : (
          events.map((event) => (
            <div key={event.id} className="event-item">
              <div className={`event-type ${event.type === 'open_article' ? 'open' : 'close'}`}>
                {event.type}
                {event.type === 'close_article' && event.reward !== undefined && (
                  <span className={`reward-badge ${event.reward >= 0 ? 'positive' : 'negative'}`}>
                    {event.reward >= 0 ? '+' : ''}{event.reward}
                  </span>
                )}
              </div>
              <div className="event-meta">
                {formatTimestamp(event.timestamp)}
                {event.timeSpentMs && ` • ${Math.round(event.timeSpentMs / 1000)}s`}
                {event.markedInteresting && ' • ★'}
              </div>
            </div>
          ))
        )}
      </div>

      <div className="debug-section">
        <h3>How Scoring Works</h3>
        <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
          <p style={{ marginBottom: '0.5rem' }}>
            <strong>Score</strong> = category + length + time_of_day
          </p>
          <p style={{ marginBottom: '0.5rem' }}>
            <strong>Rewards:</strong><br />
            • Read fully: +2<br />
            • Quick close: -1<br />
            • Mark interesting: +3
          </p>
          <p>
            <strong>Learning:</strong><br />
            score += 0.1 × reward
          </p>
        </div>
      </div>
    </aside>
  );
}

