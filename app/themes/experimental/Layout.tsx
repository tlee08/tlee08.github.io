import {
  Anchor,
  Box,
  Burger,
  Container,
  Drawer,
  Group,
  Stack,
  Text,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import type { SpotlightActionData } from "@mantine/spotlight";
import { Spotlight, spotlight } from "@mantine/spotlight";
import { identity } from "~/data/identity";
import { projects } from "~/data/projects";
import { socials } from "~/data/socials";
import { useUI } from "~/stores/ui";
import { ScrollProgress } from "~/themes/experimental/components/effects";

const year = new Date().getFullYear();

const sections = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
];

function scrollTo(id: string) {
  document
    .getElementById(id)
    ?.scrollIntoView({ behavior: "smooth", block: "start" });
}

const monoGlyph = (text: string) => (
  <span
    style={{
      fontFamily: "var(--mono)",
      color: "var(--amber)",
      fontWeight: 700,
      fontSize: 13,
    }}
  >
    {text}
  </span>
);

const actions: SpotlightActionData[] = [
  ...sections.map((section, i) => ({
    id: `section-${section.id}`,
    label: section.label,
    description: `Jump to the ${section.label.toLowerCase()} section`,
    leftSection: monoGlyph(`0${i + 1}`),
    onClick: () => {
      scrollTo(section.id);
    },
  })),
  {
    id: "top",
    label: "Back to top",
    description: "Scroll to the hero",
    leftSection: monoGlyph("↑"),
    onClick: () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
  },
  ...socials.map((social) => ({
    id: `social-${social.label}`,
    label: social.label,
    description: social.url,
    leftSection: monoGlyph("↗"),
    onClick: () => {
      window.open(social.url, "_blank", "noreferrer");
    },
  })),
  ...projects.map((project) => ({
    id: `project-${project.title}`,
    label: project.title,
    description: project.url,
    leftSection: monoGlyph("↗"),
    onClick: () => {
      window.open(project.url, "_blank", "noreferrer");
    },
  })),
];

function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const activeSection = useUI((state) => state.activeSection);

  return (
    <>
      {sections.map((section) => (
        <Anchor
          key={section.id}
          href={`#${section.id}`}
          onClick={onNavigate}
          underline="never"
          className="nav-link"
          data-active={activeSection === section.id || undefined}
        >
          {section.label}
        </Anchor>
      ))}
    </>
  );
}

export default function Layout({ children }: { children: React.ReactNode }) {
  const [opened, { toggle, close }] = useDisclosure(false);

  return (
    <>
      <ScrollProgress />
      <Spotlight
        actions={actions}
        nothingFound="Nothing found"
        highlightQuery
        limit={8}
        searchProps={{ placeholder: "Search sections, links, projects…" }}
      />

      <Box component="header" className="site-header">
        <Container size="lg">
          <Group h={64} justify="space-between">
            <Anchor href="#hero" underline="never" className="brand">
              <span className="brand__prompt">~</span>
              timothy-lee
            </Anchor>

            <Group gap="xs" visibleFrom="sm">
              <NavLinks />
              <button
                type="button"
                className="kbd-btn"
                onClick={spotlight.open}
                aria-label="Open command palette"
              >
                <kbd className="kbd">⌘K</kbd>
                Commands
              </button>
            </Group>

            <Burger
              opened={opened}
              onClick={toggle}
              hiddenFrom="sm"
              size="sm"
              aria-label="Toggle navigation"
            />
          </Group>
        </Container>
      </Box>

      <Drawer
        opened={opened}
        onClose={close}
        title={identity.name}
        hiddenFrom="sm"
        size="100%"
      >
        <Stack gap="md">
          <NavLinks onNavigate={close} />
        </Stack>
      </Drawer>

      <Box component="main">{children}</Box>

      <Box component="footer" className="site-footer">
        <Container size="lg">
          <Group justify="space-between" align="center" py="xl">
            <Group gap="md">
              {socials.map((social) => (
                <Anchor
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  underline="never"
                  className="footer-link"
                >
                  {social.label}
                </Anchor>
              ))}
            </Group>
            <Text size="sm" c="dimmed">
              &copy; {year} {identity.name}
            </Text>
          </Group>
        </Container>
      </Box>
    </>
  );
}
