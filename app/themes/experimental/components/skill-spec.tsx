import { Group } from "@mantine/core";
import type { CSSProperties, KeyboardEvent as ReactKeyboardEvent } from "react";
import { useRef, useState } from "react";
import { skillGroups, tooling } from "~/data/skills";

const slug = (value: string) =>
  value
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export function SkillSpec() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const group = skillGroups[active];

  if (!group) return null;

  const focusTab = (index: number) => {
    setActive(index);
    tabRefs.current[index]?.focus();
  };

  const onKeyDown = (
    event: ReactKeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    const last = skillGroups.length - 1;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      event.preventDefault();
      focusTab(index === last ? 0 : index + 1);
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      event.preventDefault();
      focusTab(index === 0 ? last : index - 1);
    } else if (event.key === "Home") {
      event.preventDefault();
      focusTab(0);
    } else if (event.key === "End") {
      event.preventDefault();
      focusTab(last);
    }
  };

  return (
    <>
      <div className="skill-spec">
        <div
          className="skill-spec__tabs"
          role="tablist"
          aria-label="Skill domains"
          aria-orientation="vertical"
        >
          {skillGroups.map((domain, index) => (
            <button
              key={domain.category}
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              type="button"
              role="tab"
              id={`skill-tab-${index}`}
              aria-selected={index === active}
              aria-controls={`skill-panel-${index}`}
              tabIndex={index === active ? 0 : -1}
              className={`skill-spec__tab${index === active ? " is-active" : ""}`}
              onClick={() => setActive(index)}
              onKeyDown={(event) => onKeyDown(event, index)}
            >
              <span className="skill-spec__tabindex">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="skill-spec__tabname">{domain.category}</span>
              <span className="skill-spec__tabcount">
                {domain.items.length}
              </span>
            </button>
          ))}
        </div>

        <div
          key={active}
          className="skill-spec__panel"
          role="tabpanel"
          id={`skill-panel-${active}`}
          aria-labelledby={`skill-tab-${active}`}
        >
          <div className="skill-spec__file">
            <span className="skill-spec__path">
              ~/skills/{slug(group.category)}.md
            </span>
            <span className="skill-spec__count">
              {group.items.length} entries
            </span>
          </div>
          <ul className="skill-spec__items">
            {group.items.map((item, index) => (
              <li
                className="skill-spec__item"
                key={item}
                style={{ "--i": index } as CSSProperties}
              >
                <span className="skill-spec__marker" aria-hidden="true">
                  &gt;
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <Group gap="sm" wrap="wrap" mt="md" className="skill-spec__tools">
        <span className="skill-spec__tools-label">toolbelt</span>
        {tooling.map((tool) => (
          <span key={tool} className="chip">
            {tool}
          </span>
        ))}
      </Group>
    </>
  );
}
