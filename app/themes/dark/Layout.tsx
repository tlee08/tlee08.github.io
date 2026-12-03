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
          <Group h={64} justify="space-between">
            <Anchor href="#hero" underline="never" className="brand">
              <span className="brand__mark" aria-hidden="true" />
              {identity.name}
            </Anchor>

            <Group gap={4} visibleFrom="sm" className="nav">
              <NavLinks />
            </Group>

            <Burger
              opened={opened}
              onClick={toggle}
              hiddenFrom="sm"
              size="md"
              aria-label="Toggle navigation"
              className="nav-burger"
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
        classNames={{ content: "drawer-content", body: "drawer-body" }}
      >
        <Stack gap="sm">
          <NavLinks onNavigate={close} />
        </Stack>
      </Drawer>

      <Box component="main">{children}</Box>

      <Box component="footer" className="site-footer">
        <Container size="lg">
          <Group justify="space-between" align="center" py="lg">
            <Group gap={4}>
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
            <Text className="footer-note">
              &copy; {year} {identity.name}
            </Text>
          </Group>
        </Container>
      </Box>
    </>
  );
}
