import {
  Anchor,
  Badge,
  Button,
  Card,
  Container,
  Group,
  Image,
  List,
  SimpleGrid,
  Stack,
  Text,
  Title,
} from "@mantine/core";
import { useEffect } from "react";
import { education } from "~/data/education";
import { experience } from "~/data/experience";
import { identity } from "~/data/identity";
import { projects } from "~/data/projects";
import { skillGroups, tooling } from "~/data/skills";
import { socials } from "~/data/socials";
import { useUI } from "~/stores/ui";

const SECTION_IDS = ["about", "experience", "education", "skills", "projects"];

function useActiveSectionTracking() {
  const setActiveSection = useUI((state) => state.setActiveSection);

  useEffect(() => {
    const sections = SECTION_IDS.map((id) =>
      document.getElementById(id),
    ).filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
    );

    sections.forEach((section) => {
      observer.observe(section);
    });
    return () => observer.disconnect();
  }, [setActiveSection]);
}

function Hero() {
  return (
    <Container size="lg">
      <Stack align="center" gap="md" py={128}>
        <Title order={1} ta="center">
          {identity.name}
        </Title>
        <Text size="lg" ta="center" maw={640}>
          {identity.tagline}
        </Text>
        <Group gap="sm" mt="md">
          {socials.map((social) => (
            <Button
              key={social.label}
              component="a"
              href={social.url}
              target="_blank"
              rel="noreferrer"
              variant="light"
            >
              {social.label}
            </Button>
          ))}
        </Group>
      </Stack>
    </Container>
  );
}

function About() {
  return (
    <Container size="lg">
      <Title order={2}>About</Title>
      <SimpleGrid
        cols={{ base: 1, sm: 2 }}
        spacing="xl"
        mt="lg"
        verticalSpacing="xl"
      >
        <Stack gap="md">
          {identity.about.map((paragraph) => (
            <Text key={paragraph}>{paragraph}</Text>
          ))}
        </Stack>
        <Image
          src={identity.headshot.src}
          alt={identity.headshot.alt}
          radius="md"
        />
      </SimpleGrid>
    </Container>
  );
}

function Experience() {
  return (
    <Container size="lg">
      <Title order={2}>Experience</Title>
      <Stack gap="md" mt="lg">
        {experience.map((role) => (
          <Card key={role.role} withBorder padding="lg" radius="md">
            <Group justify="space-between" align="flex-start" wrap="wrap">
              <div>
                <Text fw={700}>{role.role}</Text>
                <Text c="dimmed">{role.organisation}</Text>
              </div>
              <Text size="sm" c="dimmed">
                {role.period}
              </Text>
            </Group>
            <List mt="sm" spacing="xs">
              {role.highlights.map((highlight) => (
                <List.Item key={highlight}>{highlight}</List.Item>
              ))}
            </List>
          </Card>
        ))}
      </Stack>
    </Container>
  );
}

function Education() {
  return (
    <Container size="lg">
      <Title order={2}>Education</Title>
      <Stack gap="md" mt="lg">
        {education.map((item) => (
          <Card key={item.degree} withBorder padding="lg" radius="md">
            <Group justify="space-between" align="flex-start" wrap="wrap">
              <div>
                <Text fw={700}>
                  {item.degree}
                  {item.field !== "—" && (
                    <Text span c="dimmed">
                      {" "}
                      · {item.field}
                    </Text>
                  )}
                </Text>
                <Text c="dimmed">
                  {item.institution} · {item.period}
                </Text>
              </div>
              <Badge variant="light">{item.result}</Badge>
            </Group>
          </Card>
        ))}
      </Stack>
    </Container>
  );
}

function Skills() {
  return (
    <Container size="lg">
      <Title order={2}>Skills</Title>
      <SimpleGrid cols={{ base: 1, sm: 3 }} spacing="xl" mt="lg">
        {skillGroups.map((group) => (
          <Card key={group.category} withBorder padding="lg" radius="md">
            <Text fw={700} mb="sm">
              {group.category}
            </Text>
            <List spacing="xs">
              {group.items.map((item) => (
                <List.Item key={item}>{item}</List.Item>
              ))}
            </List>
          </Card>
        ))}
      </SimpleGrid>
      <Group gap="sm" mt="lg">
        {tooling.map((tool) => (
          <Badge key={tool} size="lg" variant="light">
            {tool}
          </Badge>
        ))}
      </Group>
    </Container>
  );
}

function Projects() {
  return (
    <Container size="lg">
      <Title order={2}>Projects</Title>
      <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="xl" mt="lg">
        {projects.map((project) => (
          <Card
            key={project.title}
            component="a"
            href={project.url}
            target="_blank"
            rel="noreferrer"
            padding="lg"
            radius="md"
            withBorder
          >
            <Card.Section>
              <Image src={project.image} alt={project.alt} height={220} />
            </Card.Section>
            <Text fw={700} mt="md">
              {project.title}
            </Text>
            <Text size="sm" c="dimmed" mt="xs">
              {project.description}
            </Text>
            <Group gap="xs" mt="sm">
              {project.tags.map((tag) => (
                <Badge key={tag} size="sm" variant="light">
                  {tag}
                </Badge>
              ))}
            </Group>
            <Anchor
              component="span"
              size="sm"
              mt="md"
              underline="never"
              display="inline-block"
            >
              View project →
            </Anchor>
          </Card>
        ))}
      </SimpleGrid>
    </Container>
  );
}

export default function Home() {
  useActiveSectionTracking();

  return (
    <>
      <section id="hero">
        <Hero />
      </section>
      <section id="about" style={{ scrollMarginTop: 80 }}>
        <About />
      </section>
      <section id="experience" style={{ scrollMarginTop: 80 }}>
        <Experience />
      </section>
      <section id="education" style={{ scrollMarginTop: 80 }}>
        <Education />
      </section>
      <section id="skills" style={{ scrollMarginTop: 80 }}>
        <Skills />
      </section>
      <section id="projects" style={{ scrollMarginTop: 80 }}>
        <Projects />
      </section>
    </>
  );
}
