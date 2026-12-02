import { Group, List, Text } from "@mantine/core";
import { useReducedMotion } from "@mantine/hooks";
import type { CSSProperties, PointerEvent as ReactPointerEvent } from "react";
import { useEffect, useRef, useState } from "react";
import { skillGroups, tooling } from "~/data/skills";

type GraphNode = {
  id: string;
  label: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  homeX: number;
  homeY: number;
  kind: "center" | "domain" | "tool";
};

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

function buildInitial(): GraphNode[] {
  const nodes: GraphNode[] = [
    {
      id: "center",
      label: "TL",
      x: 50,
      y: 50,
      vx: 0,
      vy: 0,
      homeX: 50,
      homeY: 50,
      kind: "center",
    },
  ];

  const domainAngles = [-90, 30, 150];
  skillGroups.forEach((group, i) => {
    const angle = ((domainAngles[i] ?? 0) * Math.PI) / 180;
    const x = clamp(50 + Math.cos(angle) * 26, 22, 78);
    const y = clamp(50 + Math.sin(angle) * 22, 18, 82);
    nodes.push({
      id: `d-${i}`,
      label: group.category,
      x,
      y,
      vx: 0,
      vy: 0,
      homeX: x,
      homeY: y,
      kind: "domain",
    });
  });

  tooling.forEach((tool, i) => {
    const angle = (i / tooling.length) * Math.PI * 2 - Math.PI / 2;
    const radius = i % 2 === 0 ? 40 : 44;
    const x = clamp(50 + Math.cos(angle) * radius, 11, 89);
    const y = clamp(50 + Math.sin(angle) * radius * 0.82, 13, 87);
    nodes.push({
      id: `t-${i}`,
      label: tool,
      x,
      y,
      vx: 0,
      vy: 0,
      homeX: x,
      homeY: y,
      kind: "tool",
    });
  });

  return nodes;
}

const EDGE_IDS = buildInitial()
  .filter((n) => n.kind !== "center")
  .map((n) => n.id);

export function SkillGraph() {
  const reduceMotion = useReducedMotion();
  const nodesRef = useRef<GraphNode[]>(buildInitial());
  const [, setVersion] = useState(0);
  const [dragging, setDragging] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const [selectedDomain, setSelectedDomain] = useState<number | null>(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef(0);
  const dragRef = useRef<{
    id: string;
    startX: number;
    startY: number;
    lastX: number;
    lastY: number;
    vx: number;
    vy: number;
    moved: boolean;
  } | null>(null);
  const lastDragMoved = useRef(false);

  const render = () => setVersion((v) => v + 1);

  const byId = new Map<string, GraphNode>(
    nodesRef.current.map((n): [string, GraphNode] => [n.id, n]),
  );
  const center = byId.get("center");

  const startPhysics = () => {
    if (reduceMotion || rafRef.current) return;
    const loop = () => {
      let maxSpeed = 0;
      for (const n of nodesRef.current) {
        n.vx += (n.homeX - n.x) * 0.12;
        n.vy += (n.homeY - n.y) * 0.12;
        n.vx *= 0.86;
        n.vy *= 0.86;
        n.x = clamp(n.x + n.vx, 8, 92);
        n.y = clamp(n.y + n.vy, 10, 90);
        maxSpeed = Math.max(maxSpeed, Math.abs(n.vx), Math.abs(n.vy));
      }
      render();
      if (maxSpeed > 0.05) {
        rafRef.current = requestAnimationFrame(loop);
      } else {
        rafRef.current = 0;
      }
    };
    rafRef.current = requestAnimationFrame(loop);
  };

  useEffect(
    () => () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    },
    [],
  );

  const onPointerDown = (e: ReactPointerEvent<HTMLElement>, id: string) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    const node = byId.get(id);
    dragRef.current = {
      id,
      startX: e.clientX,
      startY: e.clientY,
      lastX: node?.x ?? 50,
      lastY: node?.y ?? 50,
      vx: 0,
      vy: 0,
      moved: false,
    };
    lastDragMoved.current = false;
    setDragging(id);
  };

  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag) return;
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const x = clamp(((e.clientX - rect.left) / rect.width) * 100, 8, 92);
    const y = clamp(((e.clientY - rect.top) / rect.height) * 100, 10, 90);
    if (Math.hypot(e.clientX - drag.startX, e.clientY - drag.startY) > 4)
      drag.moved = true;
    drag.vx = x - drag.lastX;
    drag.vy = y - drag.lastY;
    drag.lastX = x;
    drag.lastY = y;
    const node = byId.get(drag.id);
    if (node) {
      node.x = x;
      node.y = y;
      node.homeX = x;
      node.homeY = y;
      render();
    }
  };

  const endDrag = () => {
    const drag = dragRef.current;
    dragRef.current = null;
    setDragging(null);
    if (!drag) return;
    lastDragMoved.current = drag.moved;
    const node = byId.get(drag.id);
    if (node) {
      node.vx = clamp(drag.vx * 2, -8, 8);
      node.vy = clamp(drag.vy * 2, -8, 8);
      node.homeX = node.x;
      node.homeY = node.y;
    }
    if (drag.moved) startPhysics();
    else render();
  };

  const selectDomain = (index: number) => {
    if (lastDragMoved.current) {
      lastDragMoved.current = false;
      return;
    }
    setSelectedDomain((prev) => (prev === index ? null : index));
  };

  const selectedNodeId = selectedDomain === null ? null : `d-${selectedDomain}`;
  const centerLit = dragging === "center" || hovered === "center";
  const edgeLit = (id: string) =>
    centerLit || id === dragging || id === hovered || id === selectedNodeId;
  const nodeLit = (id: string) => edgeLit(id);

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
            nodesRef.current = buildInitial();
            setSelectedDomain(0);
            render();
          }}
        >
          reset layout
        </button>
      </div>

      {/* biome-ignore lint/a11y/useSemanticElements: interactive drag surface for a node map */}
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
                className={`graph-edge${edgeLit(id) ? " is-lit" : ""}`}
                vectorEffect="non-scaling-stroke"
              />
            );
          })}
        </svg>

        {nodesRef.current.map((node) => {
          const style = {
            left: `${node.x}%`,
            top: `${node.y}%`,
          } as CSSProperties;
          const isDragging = dragging === node.id;
          const lit = nodeLit(node.id);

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
                }${lit ? " is-lit" : ""}`}
                aria-pressed={isSelected}
                aria-label={`${node.label} — show skills`}
                onPointerDown={(e) => onPointerDown(e, node.id)}
                onPointerEnter={() => setHovered(node.id)}
                onPointerLeave={() =>
                  setHovered((h) => (h === node.id ? null : h))
                }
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
              className={`gnode gnode--${node.kind}${isDragging ? " is-dragging" : ""}${
                lit ? " is-lit" : ""
              }`}
              aria-hidden="true"
              onPointerDown={(e) => onPointerDown(e, node.id)}
              onPointerEnter={() => setHovered(node.id)}
              onPointerLeave={() =>
                setHovered((h) => (h === node.id ? null : h))
              }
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
