import React, { useEffect, useCallback } from 'react';
import ReactFlow, {
  Node, Edge, Background, Controls, MiniMap,
  useNodesState, useEdgesState, BackgroundVariant,
} from 'reactflow';
import dagre from 'dagre';
import 'reactflow/dist/style.css';
import { RootNode, CategoryNode, ThemeNode } from './CustomNodes';

const nodeTypes = { root: RootNode, category: CategoryNode, theme: ThemeNode };

function layoutNodes(nodes: Node[], edges: Edge[]): Node[] {
  const g = new dagre.graphlib.Graph();
  g.setDefaultEdgeLabel(() => ({}));
  g.setGraph({ rankdir: 'LR', ranksep: 120, nodesep: 50 });

  nodes.forEach(n => {
    const w = n.type === 'root' ? 280 : n.type === 'category' ? 180 : 160;
    const h = n.type === 'root' ? 140 : n.type === 'theme' ? 80 : 70;
    g.setNode(n.id, { width: w, height: h });
  });
  edges.forEach(e => g.setEdge(e.source, e.target));

  dagre.layout(g);

  return nodes.map(n => {
    const pos = g.node(n.id);
    return { ...n, position: { x: pos.x - pos.width / 2, y: pos.y - pos.height / 2 } };
  });
}

interface Props {
  nodes: Node[];
  edges: Edge[];
}

export default function MindMap({ nodes: rawNodes, edges: rawEdges }: Props) {
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);

  useEffect(() => {
    if (!rawNodes.length) return;
    const laid = layoutNodes(rawNodes, rawEdges);
    setNodes(laid);
    setEdges(rawEdges);
  }, [rawNodes, rawEdges]);

  return (
    <div style={{ width: '100%', height: '100%' }}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        nodeTypes={nodeTypes}
        fitView
        fitViewOptions={{ padding: 0.15 }}
        minZoom={0.2}
        maxZoom={2}
      >
        <Background variant={BackgroundVariant.Dots} gap={24} size={1} color="#1e293b" />
        <Controls style={{ background: '#1e293b', border: '1px solid #334155' }} />
        <MiniMap
          nodeColor={n => {
            if (n.type === 'root') return '#818cf8';
            return n.data?.color || '#334155';
          }}
          style={{ background: '#0f172a', border: '1px solid #1e293b' }}
        />
      </ReactFlow>
    </div>
  );
}
