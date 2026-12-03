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

import { identity } from "~/data/identity";
import { socials } from "~/data/socials";
import { useUI } from "~/stores/ui";

const year = new Date().getFullYear();

const sections = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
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
      <Box
        component="header"
        pos="sticky"
        top={0}
        className="site-header"
        style={{ zIndex: 100 }}
      >
        <Container size="lg">
          <Group h={64} justify="space-between">
            <Anchor href="#hero" underline="never" className="brand">
              {identity.name}
            </Anchor>

            <Group gap={0} visibleFrom="sm">
              <NavLinks />
            </Group>

            <Burger
              opened={opened}
              onClick={toggle}
              hiddenFrom="sm"
              size="sm"
              color="var(--mantine-color-text)"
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
        <Stack gap={0}>
          <NavLinks onNavigate={close} />
        </Stack>
      </Drawer>

      <Box component="main">{children}</Box>

      <Box component="footer" className="site-footer">
        <Container size="lg">
          <Group justify="space-between" align="center" py="md">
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
