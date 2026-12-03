// One-shot script: scope each theme stylesheet under `.theme-<name>` so the
// four themes' global class names (`.card`, `.hero`, …) don't bleed into each
// other when all are loaded in the one SPA.
//
//   - `:root` / `:root[data-mantine-color-scheme="dark"]` / `body` decls are
//     merged into a single `.theme-<name> { … }` wrapper rule.
//   - `html` rules stay global (scroll-behavior).
//   - every other selector is prefixed with `.theme-<name> `.
//   - `@keyframes` are left untouched (keyframe selectors must not be prefixed).
import { readFileSync, writeFileSync } from "node:fs";
import postcss from "postcss";

const THEMES = ["dark", "editorial", "bold", "experimental"];

function isWrapperSelector(selector) {
  const s = selector.trim();
  return (
    s === ":root" ||
    s.startsWith(":root[") ||
    s === "body" ||
    s.startsWith("body ")
  );
}

function isGlobalSelector(selector) {
  const s = selector.trim();
  return s === "html" || s.startsWith("html ");
}

function processNodes(nodes, prefix, wrapperDecls) {
  const out = [];
  for (const node of nodes) {
    if (node.type === "comment") {
      out.push(node);
    } else if (node.type === "atrule") {
      if (node.name === "keyframes" || node.name === "-webkit-keyframes") {
        out.push(node); // leave keyframe selectors untouched
      } else if (node.name === "media" || node.name === "supports") {
        node.nodes = processNodes(node.nodes ?? [], prefix, wrapperDecls);
        out.push(node);
      } else {
        out.push(node);
      }
    } else if (node.type === "rule") {
      const selector = node.selector ?? "";
      if (isWrapperSelector(selector)) {
        node.walkDecls((decl) => wrapperDecls.push(decl.clone()));
        // dropped — folded into the wrapper
      } else if (isGlobalSelector(selector)) {
        out.push(node); // keep global
      } else {
        node.selector = selector
          .split(",")
          .map((s) => `${prefix} ${s.trim()}`)
          .join(", ");
        out.push(node);
      }
    } else {
      out.push(node);
    }
  }
  return out;
}

for (const name of THEMES) {
  const file = `app/themes/${name}/styles.css`;
  const root = postcss.parse(readFileSync(file, "utf8"));

  const wrapperDecls = [];
  const scoped = processNodes(root.nodes, `.theme-${name}`, wrapperDecls);

  const wrapper = postcss.rule({ selector: `.theme-${name}` });
  wrapper.append(wrapperDecls);
  wrapper.append({ prop: "min-height", value: "100vh" });

  root.nodes = [wrapper, ...scoped];
  writeFileSync(file, root.toString());
  console.log(`scoped ${file} (${wrapperDecls.length} wrapper decls)`);
}
