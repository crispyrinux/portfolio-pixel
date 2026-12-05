"use client";

import React, { useState } from "react";
import type { EngineeringInterestNode } from "@/data/portfolio";
import { HardwareSpecFrame } from "./HardwareSpecFrame";
import { TechTag } from "./StatusBadge";

interface NodeCoord {
  x: number;
  y: number;
  shortLabel: string;
}

const NODE_COORDS: Record<string, NodeCoord> = {
  "distributed-systems": { x: 86, y: 52, shortLabel: "DISTRIBUTED" },
  "p2p-networking": { x: 266, y: 52, shortLabel: "P2P MESH" },
  "system-design": { x: 86, y: 145, shortLabel: "SYS DESIGN" },
  "blockchain-architecture": { x: 266, y: 145, shortLabel: "BLOCKCHAIN" },
  "cloud-infrastructure": { x: 86, y: 238, shortLabel: "CLOUD INFRA" },
  "backend-scalability": { x: 266, y: 238, shortLabel: "SCALABILITY" },
};

export interface TopologyGraphProps {
  nodes: EngineeringInterestNode[];
  className?: string;
}

export function TopologyGraph({ nodes, className = "" }: TopologyGraphProps) {
  const [selectedId, setSelectedId] = useState<string>(
    nodes[0]?.id ?? "distributed-systems"
  );

  const activeNode =
    nodes.find((n) => n.id === selectedId) ?? nodes[0];

  if (!activeNode) {
    return null;
  }

  const edges: Array<{ from: string; to: string }> = [];
  const seen = new Set<string>();
  for (const node of nodes) {
    for (const target of node.connectedIds) {
      const key = [node.id, target].sort().join("::");
      if (!seen.has(key) && NODE_COORDS[node.id] && NODE_COORDS[target]) {
        seen.add(key);
        edges.push({ from: node.id, to: target });
      }
    }
  }

  return (
    <div className={`grid gap-6 lg:grid-cols-[1.05fr_1fr] ${className}`}>
      <div className="border-2 border-[var(--border-default)] bg-[var(--surface-card)] p-4 shadow-[var(--shadow-surface)] sm:p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b-2 border-[var(--border-default)] pb-2.5">
          <span className="font-mono text-xs font-bold tracking-wider uppercase">
            INTERACTIVE ARCHITECTURE MESH
          </span>
          <span className="font-mono text-xs text-[var(--ink-secondary)]">
            Select a node to inspect links
          </span>
        </div>

        <svg
          viewBox="0 0 352 290"
          role="img"
          aria-label="Interactive architecture graph connecting Distributed Systems, Peer-to-Peer Networking, System Design, Blockchain Architecture, Cloud Infrastructure, and Backend Scalability"
          className="pixel-crisp h-auto w-full border-2 border-[var(--border-default)] bg-[var(--surface-muted)]"
        >
          {edges.map((edge) => {
            const a = NODE_COORDS[edge.from];
            const b = NODE_COORDS[edge.to];
            const highlighted =
              edge.from === activeNode.id || edge.to === activeNode.id;

            return (
              <line
                key={`${edge.from}-${edge.to}`}
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                stroke={
                  highlighted
                    ? "var(--border-strong)"
                    : "var(--ink-muted)"
                }
                strokeWidth={highlighted ? 3 : 1.5}
                strokeDasharray={highlighted ? undefined : "4 4"}
              />
            );
          })}

          {nodes.map((node) => {
            const coord = NODE_COORDS[node.id];
            if (!coord) return null;
            const isSelected = node.id === activeNode.id;
            const isConnected = activeNode.connectedIds.includes(node.id);

            const rectFill = isSelected
              ? "var(--accent-primary)"
              : isConnected
                ? "var(--surface-sky-band)"
                : "var(--surface-card)";

            const textFill = isSelected
              ? "var(--accent-on-primary)"
              : isConnected
                ? "var(--ink-on-sky)"
                : "var(--ink-primary)";

            return (
              <g
                key={node.id}
                onClick={() => setSelectedId(node.id)}
                className="cursor-pointer"
              >
                <rect
                  x={coord.x - 68}
                  y={coord.y - 24}
                  width={136}
                  height={48}
                  fill={rectFill}
                  stroke="var(--border-default)"
                  strokeWidth={isSelected ? 3 : 2}
                />
                <text
                  x={coord.x}
                  y={coord.y - 5}
                  textAnchor="middle"
                  fill={textFill}
                  fontSize="8.5"
                  fontFamily="monospace"
                  fontWeight="bold"
                >
                  {node.code}
                </text>
                <text
                  x={coord.x}
                  y={coord.y + 11}
                  textAnchor="middle"
                  fill={textFill}
                  fontSize="9.5"
                  fontFamily="monospace"
                  fontWeight="bold"
                >
                  {coord.shortLabel}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Keyboard-accessible node buttons mirroring the SVG topology */}
        <div
          role="group"
          aria-label="Select engineering interest node"
          className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3"
        >
          {nodes.map((node) => {
            const isSelected = node.id === activeNode.id;
            return (
              <button
                key={node.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedId(node.id)}
                className={`min-h-[44px] cursor-pointer border-2 border-[var(--border-default)] px-2.5 py-1.5 text-left font-mono text-xs font-semibold transition-colors ${
                  isSelected
                    ? "bg-[var(--accent-primary)] text-[var(--accent-on-primary)]"
                    : "bg-[var(--surface-card)] text-[var(--ink-primary)] hover:bg-[var(--surface-muted)]"
                }`}
              >
                <span className="block text-[10px] opacity-80">{node.code}</span>
                <span className="block leading-tight">{node.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      <HardwareSpecFrame
        code={`${activeNode.code} // ACTIVE EXPLORATION`}
        title={activeNode.title}
        rows={[
          {
            label: "Connected",
            value: activeNode.connectedIds
              .map((cid) => nodes.find((n) => n.id === cid)?.title)
              .filter(Boolean)
              .join(", "),
          },
          {
            label: "Tools Used",
            value: (
              <div className="flex flex-wrap gap-1.5">
                {activeNode.relatedTools.map((tool) => (
                  <TechTag key={tool}>{tool}</TechTag>
                ))}
              </div>
            ),
          },
        ]}
      >
        <div className="space-y-3">
          <p className="font-mono text-xs font-bold tracking-wider text-[var(--ink-secondary)] uppercase">
            Core Engineering Question
          </p>
          <p className="border-2 border-[var(--border-default)] bg-[var(--surface-muted)] px-3.5 py-2.5 font-mono text-sm font-semibold text-[var(--ink-primary)]">
            {activeNode.focusQuestion}
          </p>
          <p className="font-sans text-sm leading-relaxed text-[var(--ink-secondary)]">
            {activeNode.explorationNotes}
          </p>
        </div>
      </HardwareSpecFrame>
    </div>
  );
}
