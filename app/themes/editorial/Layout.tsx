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
      <Box component="header" className="site-header">
        <Container size="lg">
          <Group h={72} justify="space-between">
            <Anchor href="#hero" underline="never" className="brand">
              {identity.name}
            </Anchor>

            <Group gap="lg" visibleFrom="sm">
              <NavLinks />
            </Group>

            <Burger
              opened={opened}
              onClick={toggle}
              hiddenFrom="sm"
              size="md"
              className="burger"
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
        <Stack gap="lg" className="drawer-nav">
          <NavLinks onNavigate={close} />
        </Stack>
      </Drawer>

      <Box component="main">{children}</Box>

      <Box component="footer" className="site-footer">
        <Container size="lg">
          <Group justify="space-between" align="center" py="xl" wrap="wrap">
            <Group gap="lg">
              {socials.map((social) => (
                <Anchor
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  underline="never"
                  className="underline-link social-link"
                >
                  {social.label}
                </Anchor>
              ))}
            </Group>
            <Text size="sm" c="var(--muted)">
              &copy; {year} {identity.name}
            </Text>
          </Group>
        </Container>
      </Box>
    </>
  );
}
