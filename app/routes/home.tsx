import { useEffect } from "react";
import type { CSSProperties, PointerEvent as ReactPointerEvent, ReactNode } from "react";
import {
  Badge,
  Box,
  Container,
  Grid,
  Group,
  Image,
  List,
  SimpleGrid,
  Stack,
  Text,
  Title,
} from "@mantine/core";
import { GlareCard, Magnetic, SkillDiagram, Stats } from "~/components/effects";
import { Terminal } from "~/components/terminal";
import type { TerminalLine } from "~/components/terminal";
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
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null,
    );

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [setActiveSection]);
}

const TERMINAL_LINES: TerminalLine[] = [
  { kind: "cmd", text: "whoami" },
  { kind: "out", text: "Timothy Lee — data scientist" },
  { kind: "gap" },
  { kind: "cmd", text: "cat role.txt" },
  { kind: "out", text: identity.tagline },
  { kind: "gap" },
  { kind: "cmd", text: "ls ./projects" },
  { kind: "out", text: "xl-nta   behavysis   cellcounter   newser" },
  { kind: "gap" },
  { kind: "cmd", text: "open ./socials" },
  { kind: "out", text: "linkedin.com/in/timothy-lee   github.com/tlee08" },
];

const STATS = [
  { value: experience.length, label: "Roles" },
  { value: projects.length, label: "Projects" },
  { value: tooling.length, label: "Core tools" },
  { value: skillGroups.length, label: "Skill domains" },
];

function Hero() {
  const onMove = (e: ReactPointerEvent<HTMLElement>) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${(((e.clientX - r.left) / r.width) * 100).toFixed(1)}%`);
    el.style.setProperty("--my", `${(((e.clientY - r.top) / r.height) * 100).toFixed(1)}%`);
  };

  return (
    <section id="hero" className="hero" onPointerMove={onMove}>
      <Container size="lg">
        <Grid align="center" style={{ "--grid-gutter": "var(--mantine-spacing-xl)" } as CSSProperties}>
          <Grid.Col span={{ base: 12, md: 6 }}>
            <Stack gap="md" className="hero-in">
              <Text component="p" className="hero-eyebrow">
                ~/timothy-lee · portfolio
              </Text>
              <Title order={1} className="hero-name">
                {identity.name}
                <span className="hero-cursor" aria-hidden="true" />
              </Title>
              <Text className="hero-tagline">{identity.tagline}</Text>
              <Group gap="sm" mt="md">
                <Magnetic>
                  <a href="#projects" className="btn-primary">
                    View projects
                  </a>
                </Magnetic>
                {socials.map((social) => (
                  <Magnetic key={social.label}>
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-ghost"
                    >
                      {social.label}
                    </a>
                  </Magnetic>
                ))}
              </Group>
              <Text component="p" className="hero-hint" mt="md" visibleFrom="sm">
                <kbd className="kbd">⌘K</kbd>
                to jump anywhere
              </Text>
            </Stack>
          </Grid.Col>
          <Grid.Col span={{ base: 12, md: 6 }}>
            <Terminal lines={TERMINAL_LINES} prompt="tim@portfolio ~ $" />
          </Grid.Col>
        </Grid>
      </Container>
    </section>
  );
}

function Section({ id, num, children }: { id: string; num: string; children: ReactNode }) {
  return (
    <section id={id} className="section">
      <span className="ghost" aria-hidden="true">
        {num}
      </span>
      <Container size="lg" className="section-inner">
        {children}
      </Container>
    </section>
  );
}

function SectionHeading({ eyebrow, label }: { eyebrow: string; label: string }) {
  return (
    <header className="section-head">
      <Text component="p" className="eyebrow">
        {eyebrow}
      </Text>
      <Title order={2}>{label}</Title>
    </header>
  );
}

function About() {
  return (
    <>
      <SectionHeading eyebrow="whoami" label="About" />
      <Grid align="center" style={{ "--grid-gutter": "var(--mantine-spacing-xl)" } as CSSProperties}>
        <Grid.Col span={{ base: 12, sm: 7 }}>
          <Stack gap="md">
            {identity.about.map((paragraph) => (
              <Text key={paragraph} size="lg" style={{ lineHeight: 1.7 }}>
                {paragraph}
              </Text>
            ))}
          </Stack>
        </Grid.Col>
        <Grid.Col span={{ base: 12, sm: 5 }}>
          <Image
            src={identity.headshot.src}
            alt={identity.headshot.alt}
            radius="sm"
            className="headshot"
          />
        </Grid.Col>
      </Grid>
    </>
  );
}

function Experience() {
  return (
    <>
      <SectionHeading eyebrow="history" label="Experience" />
      <Stack gap="md">
        {experience.map((role) => (
          <GlareCard key={role.role}>
            <Group justify="space-between" align="flex-start" wrap="wrap" gap="xs">
              <Box>
                <Text component="h3">{role.role}</Text>
                <Text component="span" className="meta">
                  {role.organisation}
                </Text>
              </Box>
              <Text component="span" className="meta period">
                {role.period}
              </Text>
            </Group>
            <List mt="md" spacing="xs">
              {role.highlights.map((highlight) => (
                <List.Item key={highlight}>{highlight}</List.Item>
              ))}
            </List>
          </GlareCard>
        ))}
      </Stack>
    </>
  );
}

function Education() {
  return (
    <>
      <SectionHeading eyebrow="education" label="Education" />
      <Stack gap="md">
        {education.map((item) => (
          <GlareCard key={item.degree}>
            <Group justify="space-between" align="flex-start" wrap="wrap" gap="xs">
              <Box>
                <Text component="h3">
                  {item.degree}
                  {item.field !== "—" && (
                    <Text span c="dimmed">
                      {" "}
                      · {item.field}
                    </Text>
                  )}
                </Text>
                <Text className="meta">
                  {item.institution} · {item.period}
                </Text>
              </Box>
              <Badge variant="light" color="amber">
                {item.result}
              </Badge>
            </Group>
          </GlareCard>
        ))}
      </Stack>
    </>
  );
}

function Skills() {
  return (
    <>
      <SectionHeading eyebrow="stack" label="Skills" />
      <SkillDiagram />
      <SimpleGrid cols={{ base: 1, sm: 3 }} spacing="md">
        {skillGroups.map((group) => (
          <GlareCard key={group.category}>
            <Text component="h3" mb="sm">
              {group.category}
            </Text>
            <List spacing="xs">
              {group.items.map((item) => (
                <List.Item key={item}>{item}</List.Item>
              ))}
            </List>
          </GlareCard>
        ))}
      </SimpleGrid>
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

function Projects() {
  return (
    <>
      <SectionHeading eyebrow="portfolio" label="Projects" />
      <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="md">
        {projects.map((project) => (
          <GlareCard key={project.title} href={project.url} style={{ padding: 0 }}>
            <div className="project-media">
              <Image src={project.image} alt={project.alt} />
            </div>
            <Box p="lg">
              <Text component="h3">{project.title}</Text>
              <Text size="sm" c="dimmed" mt="xs">
                {project.description}
              </Text>
              <span className="project-link">View project →</span>
            </Box>
          </GlareCard>
        ))}
      </SimpleGrid>
    </>
  );
}

export default function Home() {
  useActiveSectionTracking();

  return (
    <>
      <div className="page-grid" aria-hidden="true" />
      <Hero />

      <section aria-label="Highlights" className="stats-band">
        <Container size="lg">
          <Stats items={STATS} />
        </Container>
      </section>

      <Section id="about" num="01">
        <About />
      </Section>
      <Section id="experience" num="02">
        <Experience />
      </Section>
      <Section id="education" num="03">
        <Education />
      </Section>
      <Section id="skills" num="04">
        <Skills />
      </Section>
      <Section id="projects" num="05">
        <Projects />
      </Section>
    </>
  );
}
