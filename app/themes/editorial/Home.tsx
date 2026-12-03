import {
  Anchor,
  Badge,
  Box,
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
  eyebrow,
  title,
}: {
  eyebrow: string;
  title: string;
}) {
  return (
    <Box>
      <Text component="p" className="eyebrow">
        {eyebrow}
      </Text>
      <Title order={2}>{title}</Title>
    </Box>
  );
}

function Hero() {
  return (
    <section id="hero" className="section hero-section">
      <Container size="lg">
        <Stack className="hero-inner" gap="lg">
          <Text component="p" className="hero-eyebrow">
            Data Science · Neuroscience
          </Text>
          <Title order={1}>{identity.name}</Title>
          <Text className="hero-tagline">{identity.tagline}</Text>
          <Group gap="lg" mt="md">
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
        </Stack>
      </Container>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="section">
      <Container size="lg">
        <SectionHeading eyebrow="About" title="Who I am" />
        <SimpleGrid
          cols={{ base: 1, sm: 2 }}
          spacing="xl"
          verticalSpacing="xl"
          mt="xl"
        >
          <Stack gap="md">
            {identity.about.map((paragraph) => (
              <Text component="p" key={paragraph}>
                {paragraph}
              </Text>
            ))}
          </Stack>
          <Box className="portrait">
            <Image
              src={identity.headshot.src}
              alt={identity.headshot.alt}
              radius="sm"
            />
          </Box>
        </SimpleGrid>
      </Container>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="section">
      <Container size="lg">
        <SectionHeading eyebrow="Experience" title="Where I have worked" />
        <Stack gap="0" mt="xl">
          {experience.map((role) => (
            <Box key={role.role} className="entry">
              <Group
                justify="space-between"
                align="flex-start"
                wrap="wrap"
                gap="xs"
              >
                <div>
                  <Text className="entry-role">{role.role}</Text>
                  <Text className="entry-org">{role.organisation}</Text>
                </div>
                <Text className="entry-period">{role.period}</Text>
              </Group>
              <List className="entry-list" spacing="xs" mt="md">
                {role.highlights.map((highlight) => (
                  <List.Item key={highlight}>{highlight}</List.Item>
                ))}
              </List>
            </Box>
          ))}
        </Stack>
      </Container>
    </section>
  );
}

function Education() {
  return (
    <section id="education" className="section">
      <Container size="lg">
        <SectionHeading eyebrow="Education" title="Academic record" />
        <Stack gap="0" mt="xl">
          {education.map((item) => (
            <Box key={item.degree} className="entry">
              <Group
                justify="space-between"
                align="flex-start"
                wrap="wrap"
                gap="xs"
              >
                <div>
                  <Text className="entry-role">
                    {item.degree}
                    {item.field !== "—" && (
                      <Text span className="entry-field">
                        {" "}
                        · {item.field}
                      </Text>
                    )}
                  </Text>
                  <Text className="entry-org">
                    {item.institution} · {item.period}
                  </Text>
                </div>
                <Text className="entry-result">{item.result}</Text>
              </Group>
            </Box>
          ))}
        </Stack>
      </Container>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="section">
      <Container size="lg">
        <SectionHeading eyebrow="Skills" title="What I work with" />
        <SimpleGrid
          cols={{ base: 1, sm: 3 }}
          spacing="xl"
          verticalSpacing="xl"
          mt="xl"
        >
          {skillGroups.map((group) => (
            <Box key={group.category}>
              <Text className="skill-category">{group.category}</Text>
              <List className="entry-list" spacing="xs" mt="md">
                {group.items.map((item) => (
                  <List.Item key={item}>{item}</List.Item>
                ))}
              </List>
            </Box>
          ))}
        </SimpleGrid>
        <Group gap="xs" mt="xl">
          {tooling.map((tool) => (
            <Text key={tool} component="span" className="tag">
              {tool}
            </Text>
          ))}
        </Group>
      </Container>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="section">
      <Container size="lg">
        <SectionHeading eyebrow="Projects" title="Selected work" />
        <SimpleGrid
          cols={{ base: 1, sm: 2 }}
          spacing="xl"
          verticalSpacing="xl"
          mt="xl"
        >
          {projects.map((project) => (
            <Card
              key={project.title}
              component="a"
              href={project.url}
              target="_blank"
              rel="noreferrer"
              className="project-card"
              padding="lg"
              radius="sm"
              withBorder
            >
              <Card.Section className="project-media">
                <Image src={project.image} alt={project.alt} height={220} />
              </Card.Section>
              <Text className="project-title" mt="lg">
                {project.title}
              </Text>
              <Text className="entry-list" size="sm" mt="xs">
                {project.description}
              </Text>
              <Group gap="xs" mt="sm">
                {project.tags.map((tag) => (
                  <Badge key={tag} size="sm" variant="light">
                    {tag}
                  </Badge>
                ))}
              </Group>
              <Text component="span" className="project-link" size="sm">
                View project <span aria-hidden="true">→</span>
              </Text>
            </Card>
          ))}
        </SimpleGrid>
      </Container>
    </section>
  );
}

export default function Home() {
  useActiveSectionTracking();

  return (
    <>
      <Hero />
      <About />
      <Experience />
      <Education />
      <Skills />
      <Projects />
    </>
  );
}
