import React, { useState } from 'react';
import { Handle, Position, NodeProps } from 'reactflow';

const sentimentEmoji = (s: string) => ({ positive: '😊', negative: '😟', mixed: '😐', neutral: '😐' }[s] || '😐');
const sentimentColor = (s: string) => ({ positive: '#22c55e', negative: '#ef4444', mixed: '#f59e0b', neutral: '#94a3b8' }[s] || '#94a3b8');

export function RootNode({ data }: NodeProps) {
  return (
    <div style={{
      background: 'linear-gradient(135deg, #1e1b4b, #312e81)',
      border: '2px solid #818cf8',
      borderRadius: 16,
      padding: '16px 24px',
      minWidth: 220,
      textAlign: 'center',
      boxShadow: '0 0 40px rgba(129,140,248,0.3)',
    }}>
      <div style={{ fontSize: 11, color: '#a5b4fc', marginBottom: 4, letterSpacing: 2, textTransform: 'uppercase' }}>
        Listening to
      </div>
      <div style={{ fontSize: 18, fontWeight: 700, color: '#e0e7ff', marginBottom: 8 }}>{data.label}</div>
      <div style={{ fontSize: 12, color: sentimentColor(data.sentiment) }}>
        {sentimentEmoji(data.sentiment)} {data.sentiment} · {data.postCount} posts
      </div>
      {data.summary && (
        <div style={{ fontSize: 11, color: '#cbd5e1', marginTop: 10, lineHeight: 1.5, maxWidth: 260 }}>
          {data.summary}
        </div>
      )}
      <Handle type="source" position={Position.Right} style={{ background: '#818cf8' }} />
      <Handle type="source" position={Position.Left} style={{ background: '#818cf8' }} />
      <Handle type="source" position={Position.Top} style={{ background: '#818cf8' }} />
      <Handle type="source" position={Position.Bottom} style={{ background: '#818cf8' }} />
    </div>
  );
}

export function CategoryNode({ data }: NodeProps) {
  return (
    <div style={{
      background: '#1e293b',
      border: `2px solid ${data.color}`,
      borderRadius: 12,
      padding: '10px 18px',
      minWidth: 160,
      textAlign: 'center',
      boxShadow: `0 0 20px ${data.color}33`,
    }}>
      <Handle type="target" position={Position.Left} style={{ background: data.color }} />
      <Handle type="target" position={Position.Right} style={{ background: data.color }} />
      <Handle type="target" position={Position.Top} style={{ background: data.color }} />
      <Handle type="target" position={Position.Bottom} style={{ background: data.color }} />
      <div style={{ fontSize: 13, fontWeight: 600, color: data.color }}>{data.label}</div>
      <div style={{ fontSize: 11, color: '#94a3b8', marginTop: 3 }}>{data.volume} mentions</div>
      <Handle type="source" position={Position.Right} style={{ background: data.color }} />
      <Handle type="source" position={Position.Left} style={{ background: data.color }} />
      <Handle type="source" position={Position.Top} style={{ background: data.color }} />
      <Handle type="source" position={Position.Bottom} style={{ background: data.color }} />
    </div>
  );
}

export function ThemeNode({ data }: NodeProps) {
  const [expanded, setExpanded] = useState(false);
  const size = Math.max(140, 80 + data.weight * 12);

  return (
    <div
      onClick={() => setExpanded(e => !e)}
      style={{
        background: '#0f172a',
        border: `1.5px solid ${data.color}88`,
        borderRadius: 10,
        padding: '8px 14px',
        width: size,
        cursor: 'pointer',
        transition: 'all 0.2s',
        boxShadow: expanded ? `0 0 16px ${data.color}55` : 'none',
      }}
    >
      <Handle type="target" position={Position.Left} style={{ background: data.color + '88' }} />
      <Handle type="target" position={Position.Top} style={{ background: data.color + '88' }} />
      <div style={{ fontSize: 12, fontWeight: 600, color: '#e2e8f0', marginBottom: 4 }}>{data.label}</div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <div style={{
          width: `${data.weight * 10}%`, height: 3, background: data.color,
          borderRadius: 2, maxWidth: '100%',
        }} />
        <span style={{ fontSize: 10, color: sentimentColor(data.sentiment) }}>
          {sentimentEmoji(data.sentiment)}
        </span>
      </div>
      {expanded && (
        <div style={{ marginTop: 8 }}>
          <div style={{ fontSize: 11, color: '#94a3b8', lineHeight: 1.5 }}>{data.description}</div>
          {data.quotes?.map((q: string, i: number) => (
            <div key={i} style={{
              marginTop: 6, fontSize: 10, color: '#64748b',
              borderLeft: `2px solid ${data.color}66`, paddingLeft: 6, fontStyle: 'italic',
            }}>
              "{q}"
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
