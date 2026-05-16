import React, { useEffect, useState, useCallback } from 'react';
import MindMap from './components/MindMap';

const API = '/api';

interface Snapshot {
  id: number;
  topic: string;
  created_at: string;
  post_count: number;
  summary: string;
  nodes: any[];
  edges: any[];
}

interface Status {
  topic: string;
  last_scan: string | null;
  next_scan: string | null;
  total_snapshots: number;
}

interface HistoryEntry {
  id: number;
  created_at: string;
  post_count: number;
  summary: string;
}

function formatTime(iso: string | null) {
  if (!iso) return '—';
  return new Date(iso).toLocaleString();
}

export default function App() {
  const [snapshot, setSnapshot] = useState<Snapshot | null>(null);
  const [status, setStatus] = useState<Status | null>(null);
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [scanning, setScanning] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showHistory, setShowHistory] = useState(false);
  const [pending, setPending] = useState(false);

  const fetchData = useCallback(async (snapshotId?: number) => {
    try {
      const url = snapshotId ? `${API}/mindmap/${snapshotId}` : `${API}/mindmap`;
      const [snapRes, statusRes, histRes] = await Promise.all([
        fetch(url),
        fetch(`${API}/status`),
        fetch(`${API}/history`),
      ]);
      const snapData = await snapRes.json();
      const statusData = await statusRes.json();
      const histData = await histRes.json();

      if (snapData.status === 'pending') {
        setPending(true);
      } else {
        setPending(false);
        setSnapshot(snapData);
      }
      setStatus(statusData);
      setHistory(histData);
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
    const interval = setInterval(() => fetchData(), 30_000);
    return () => clearInterval(interval);
  }, [fetchData]);

  // Poll while pending
  useEffect(() => {
    if (!pending) return;
    const t = setInterval(() => fetchData(), 5000);
    return () => clearInterval(t);
  }, [pending, fetchData]);

  const triggerScan = async () => {
    setScanning(true);
    await fetch(`${API}/scan`, { method: 'POST' });
    setTimeout(() => {
      setScanning(false);
      fetchData();
    }, 3000);
  };

  if (loading) return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh', color: '#94a3b8' }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: 32, marginBottom: 12 }}>🔍</div>
        <div>Loading social listening data...</div>
      </div>
    </div>
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', background: '#0f0f13' }}>
      {/* Header */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '12px 20px', background: '#0d1117',
        borderBottom: '1px solid #1e293b', flexShrink: 0,
      }}>
        <div>
          <div style={{ fontSize: 16, fontWeight: 700, color: '#e2e8f0' }}>
            📡 Social Listner
          </div>
          {status && (
            <div style={{ fontSize: 11, color: '#64748b', marginTop: 2 }}>
              {status.topic} · {status.total_snapshots} snapshots
            </div>
          )}
        </div>

        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          {status && (
            <div style={{ fontSize: 11, color: '#64748b', textAlign: 'right' }}>
              <div>Last scan: {formatTime(status.last_scan)}</div>
              <div>Next scan: {formatTime(status.next_scan)}</div>
            </div>
          )}
          <button
            onClick={() => setShowHistory(h => !h)}
            style={{
              padding: '6px 14px', background: '#1e293b', border: '1px solid #334155',
              borderRadius: 6, color: '#94a3b8', cursor: 'pointer', fontSize: 12,
            }}
          >
            {showHistory ? 'Hide History' : 'History'}
          </button>
          <button
            onClick={triggerScan}
            disabled={scanning}
            style={{
              padding: '6px 14px', background: scanning ? '#1e293b' : '#312e81',
              border: '1px solid #4f46e5', borderRadius: 6, color: '#a5b4fc',
              cursor: scanning ? 'not-allowed' : 'pointer', fontSize: 12,
            }}
          >
            {scanning ? '⏳ Scanning...' : '⚡ Scan Now'}
          </button>
        </div>
      </div>

      {/* Summary bar */}
      {snapshot?.summary && (
        <div style={{
          padding: '8px 20px', background: '#0d1117',
          borderBottom: '1px solid #1e293b', fontSize: 12,
          color: '#94a3b8', flexShrink: 0,
        }}>
          <span style={{ color: '#64748b', marginRight: 8 }}>Summary:</span>
          {snapshot.summary}
          <span style={{ marginLeft: 12, color: '#475569' }}>
            · {snapshot.post_count} posts analyzed · {formatTime(snapshot.created_at)}
          </span>
        </div>
      )}

      <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
        {/* History Panel */}
        {showHistory && (
          <div style={{
            width: 280, background: '#0d1117', borderRight: '1px solid #1e293b',
            overflowY: 'auto', flexShrink: 0,
          }}>
            <div style={{ padding: '12px 16px', borderBottom: '1px solid #1e293b', fontSize: 12, color: '#64748b', fontWeight: 600 }}>
              SCAN HISTORY
            </div>
            {history.map(h => (
              <div
                key={h.id}
                onClick={() => fetchData(h.id)}
                style={{
                  padding: '10px 16px', borderBottom: '1px solid #0f172a',
                  cursor: 'pointer', opacity: snapshot?.id === h.id ? 1 : 0.7,
                  background: snapshot?.id === h.id ? '#0f172a' : 'transparent',
                  transition: 'background 0.15s',
                }}
                onMouseEnter={e => (e.currentTarget.style.background = '#0f172a')}
                onMouseLeave={e => (e.currentTarget.style.background = snapshot?.id === h.id ? '#0f172a' : 'transparent')}
              >
                <div style={{ fontSize: 11, color: '#e2e8f0', marginBottom: 3 }}>
                  {formatTime(h.created_at)}
                </div>
                <div style={{ fontSize: 11, color: '#64748b' }}>{h.post_count} posts</div>
                <div style={{ fontSize: 10, color: '#475569', marginTop: 4, lineHeight: 1.4 }}>
                  {h.summary?.slice(0, 80)}...
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Mind Map */}
        <div style={{ flex: 1, position: 'relative' }}>
          {pending ? (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', flexDirection: 'column', gap: 12 }}>
              <div style={{ fontSize: 40 }}>🔍</div>
              <div style={{ color: '#94a3b8', fontSize: 16 }}>First scan in progress...</div>
              <div style={{ color: '#64748b', fontSize: 12 }}>Collecting posts from Reddit, HN, YouTube...</div>
              <div style={{ marginTop: 8 }}>
                <span style={{ display: 'inline-block', animation: 'spin 1s linear infinite' }}>⏳</span>
              </div>
            </div>
          ) : snapshot ? (
            <MindMap nodes={snapshot.nodes} edges={snapshot.edges} />
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: '#64748b' }}>
              No data yet. Click "Scan Now" to start.
            </div>
          )}

          {/* Legend */}
          <div style={{
            position: 'absolute', bottom: 20, left: 20, background: '#0d1117',
            border: '1px solid #1e293b', borderRadius: 8, padding: '10px 14px',
            fontSize: 11, color: '#64748b',
          }}>
            <div style={{ marginBottom: 6, fontWeight: 600, color: '#94a3b8' }}>Click themes to expand</div>
            {[
              ['#ef4444', 'Pain Points'],
              ['#22c55e', 'Excitement'],
              ['#f59e0b', 'Feature Gaps'],
              ['#f97316', 'Bugs'],
              ['#8b5cf6', 'UI/UX'],
              ['#3b82f6', 'Comparisons'],
              ['#06b6d4', 'Use Cases'],
            ].map(([color, label]) => (
              <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 3 }}>
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: color }} />
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
