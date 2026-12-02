import { Group, List, Text } from "@mantine/core";
import type { CSSProperties, PointerEvent as ReactPointerEvent } from "react";
import { useRef, useState } from "react";
import { skillGroups, tooling } from "~/data/skills";

type GraphNode = {
  id: string;
  label: string;
  x: number;
  y: number;
  kind: "center" | "domain" | "tool";
};

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

function buildInitial(): GraphNode[] {
  const nodes: GraphNode[] = [
    { id: "center", label: "TL", x: 50, y: 50, kind: "center" },
  ];

  const domainAngles = [-90, 30, 150];
  skillGroups.forEach((group, i) => {
    const angle = ((domainAngles[i] ?? 0) * Math.PI) / 180;
    nodes.push({
      id: `d-${i}`,
      label: group.category,
      x: clamp(50 + Math.cos(angle) * 26, 22, 78),
      y: clamp(50 + Math.sin(angle) * 22, 18, 82),
      kind: "domain",
    });
  });

  tooling.forEach((tool, i) => {
    const angle = (i / tooling.length) * Math.PI * 2 - Math.PI / 2;
    const radius = i % 2 === 0 ? 40 : 44;
    nodes.push({
      id: `t-${i}`,
      label: tool,
      x: clamp(50 + Math.cos(angle) * radius, 11, 89),
      y: clamp(50 + Math.sin(angle) * radius * 0.82, 13, 87),
      kind: "tool",
    });
  });

  return nodes;
}

const EDGE_IDS = buildInitial()
  .filter((n) => n.kind !== "center")
  .map((n) => n.id);

export function SkillGraph() {
  const [nodes, setNodes] = useState<GraphNode[]>(() => buildInitial());
  const [selectedDomain, setSelectedDomain] = useState<number | null>(0);
  const [dragging, setDragging] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const dragState = useRef<{
    id: string;
    startX: number;
    startY: number;
    moved: boolean;
  } | null>(null);

  const byId = new Map<string, GraphNode>(
    nodes.map((n): [string, GraphNode] => [n.id, n]),
  );
  const center = byId.get("center");

  const onPointerDown = (e: ReactPointerEvent<HTMLElement>, id: string) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    dragState.current = {
      id,
      startX: e.clientX,
      startY: e.clientY,
      moved: false,
    };
    setDragging(id);
  };

  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const state = dragState.current;
    if (!state) return;
    if (Math.hypot(e.clientX - state.startX, e.clientY - state.startY) > 4)
      state.moved = true;
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const x = clamp(((e.clientX - rect.left) / rect.width) * 100, 8, 92);
    const y = clamp(((e.clientY - rect.top) / rect.height) * 100, 10, 90);
    setNodes((prev) =>
      prev.map((n) => (n.id === state.id ? { ...n, x, y } : n)),
    );
  };

  const endDrag = () => {
    dragState.current = null;
    setDragging(null);
  };

  const selectDomain = (index: number) => {
    if (dragState.current?.moved) return;
    setSelectedDomain((prev) => (prev === index ? null : index));
  };

  const active = selectedDomain === null ? null : skillGroups[selectedDomain];

  return (
    <>
      <div className="graph-toolbar">
        <Text component="p" className="graph-hint">
          drag any node · click a domain to expand
        </Text>
        <button
          type="button"
          className="graph-reset"
          onClick={() => {
            setNodes(buildInitial());
            setSelectedDomain(0);
          }}
        >
          reset layout
        </button>
      </div>

      {/* biome-ignore lint/a11y/useSemanticElements: interactive map container */}
      <div
        ref={containerRef}
        className="skill-graph"
        role="group"
        aria-label="Interactive skills map. Drag nodes to rearrange; select a domain to list its skills."
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerLeave={endDrag}
      >
        <svg
          className="graph-edges"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {EDGE_IDS.map((id) => {
            const node = byId.get(id);
            if (!node || !center) return null;
            return (
              <line
                key={id}
                x1={center.x}
                y1={center.y}
                x2={node.x}
                y2={node.y}
                className="graph-edge"
                vectorEffect="non-scaling-stroke"
              />
            );
          })}
        </svg>

        {nodes.map((node) => {
          const style = {
            left: `${node.x}%`,
            top: `${node.y}%`,
          } as CSSProperties;
          const isDragging = dragging === node.id;

          if (node.kind === "domain") {
            const domainIndex = Number(node.id.slice(2));
            const isSelected = selectedDomain === domainIndex;
            return (
              <button
                key={node.id}
                type="button"
                style={style}
                className={`gnode gnode--domain${isSelected ? " is-selected" : ""}${
                  isDragging ? " is-dragging" : ""
                }`}
                aria-pressed={isSelected}
                aria-label={`${node.label} — show skills`}
                onPointerDown={(e) => onPointerDown(e, node.id)}
                onClick={() => selectDomain(domainIndex)}
              >
                <span className="gnode__float">
                  <span className="gnode__body">{node.label}</span>
                </span>
              </button>
            );
          }

          return (
            <div
              key={node.id}
              style={style}
              className={`gnode gnode--${node.kind}${isDragging ? " is-dragging" : ""}`}
              aria-hidden="true"
              onPointerDown={(e) => onPointerDown(e, node.id)}
            >
              <span className="gnode__float">
                <span className="gnode__body">{node.label}</span>
              </span>
            </div>
          );
        })}
      </div>

      <div className="graph-detail" aria-live="polite">
        {active ? (
          <>
            <Text component="h3" className="graph-detail__title">
              {active.category}
            </Text>
            <List spacing={6} size="sm">
              {active.items.map((item) => (
                <List.Item key={item}>{item}</List.Item>
              ))}
            </List>
          </>
        ) : (
          <Text c="dimmed" size="sm">
            Select a domain node above to expand its skills.
          </Text>
        )}
      </div>

      <Group gap="sm" mt="lg" justify="center">
        {tooling.map((tool) => (
          <span key={tool} className="chip">
            {tool}
          </span>
        ))}
      </Group>
    </>
  );
}
