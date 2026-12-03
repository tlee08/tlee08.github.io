import {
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

function SectionHeading({
  index,
  children,
}: {
  index: string;
  children: React.ReactNode;
}) {
  return (
    <div style={{ marginBottom: 32 }}>
      <Text component="span" className="mono-label" aria-hidden="true">
        {index}
      </Text>
      <Title order={2} mt={6}>
        {children}
      </Title>
    </div>
  );
}

function Hero() {
  return (
    <Container size="lg" className="hero">
      <div className="hero-inner">
        <Text component="span" className="mono-label">
          {"// computing × mathematics"}
        </Text>
        <Title order={1}>{identity.name}</Title>
        <Text className="hero-tagline">{identity.tagline}</Text>
        <Group gap="sm" justify="center" mt="md">
          {socials.map((social) => (
            <Button
              key={social.label}
              component="a"
              href={social.url}
              target="_blank"
              rel="noreferrer"
              variant="light"
              color="brand"
              radius="xl"
            >
              {social.label}
            </Button>
          ))}
        </Group>
      </div>
    </Container>
  );
}

function About() {
  return (
    <Container size="lg">
      <SectionHeading index="01">About</SectionHeading>
      <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="xl" verticalSpacing="xl">
        <Stack gap="md">
          {identity.about.map((paragraph) => (
            <Text key={paragraph}>{paragraph}</Text>
          ))}
        </Stack>
        <Image
          src={identity.headshot.src}
          alt={identity.headshot.alt}
          radius="md"
          className="headshot"
        />
      </SimpleGrid>
    </Container>
  );
}

function Experience() {
  return (
    <Container size="lg">
      <SectionHeading index="02">Experience</SectionHeading>
      <Stack gap="md">
        {experience.map((role) => (
          <Card key={role.role} padding="lg" className="card">
            <Group justify="space-between" align="flex-start" wrap="wrap">
              <div>
                <Text fw={700} fz="lg">
                  {role.role}
                </Text>
                <Text c="dimmed">{role.organisation}</Text>
              </div>
              <Text className="meta">{role.period}</Text>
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
      <SectionHeading index="03">Education</SectionHeading>
      <Stack gap="md">
        {education.map((item) => (
          <Card key={item.degree} padding="lg" className="card">
            <Group justify="space-between" align="flex-start" wrap="wrap">
              <div>
                <Text fw={700} fz="lg">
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
              <Badge variant="light" color="brand">
                {item.result}
              </Badge>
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
      <SectionHeading index="04">Skills</SectionHeading>
      <SimpleGrid cols={{ base: 1, sm: 3 }} spacing="lg" verticalSpacing="lg">
        {skillGroups.map((group) => (
          <Card key={group.category} padding="lg" className="card">
            <Text fw={700} mb="sm">
              {group.category}
            </Text>
            <List spacing="xs" c="dimmed">
              {group.items.map((item) => (
                <List.Item key={item}>{item}</List.Item>
              ))}
            </List>
          </Card>
        ))}
      </SimpleGrid>
      <Group gap="sm" mt="xl">
        {tooling.map((tool) => (
          <span key={tool} className="chip">
            {tool}
          </span>
        ))}
      </Group>
    </Container>
  );
}

function Projects() {
  return (
    <Container size="lg">
      <SectionHeading index="05">Projects</SectionHeading>
      <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="lg" verticalSpacing="lg">
        {projects.map((project) => (
          <Card
            key={project.title}
            component="a"
            href={project.url}
            target="_blank"
            rel="noreferrer"
            padding="lg"
            className="card"
          >
            <Card.Section className="project-media">
              <Image src={project.image} alt={project.alt} height={220} />
            </Card.Section>
            <Text fw={700} fz="lg" mt="md">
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
            <Text component="span" className="project-link" mt="md">
              View project <span aria-hidden="true">→</span>
            </Text>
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
      <section id="about" className="section">
        <About />
      </section>
      <section id="experience" className="section">
        <Experience />
      </section>
      <section id="education" className="section">
        <Education />
      </section>
      <section id="skills" className="section">
        <Skills />
      </section>
      <section id="projects" className="section">
        <Projects />
      </section>
    </>
  );
}
