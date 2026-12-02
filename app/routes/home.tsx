import {
  Badge,
  Box,
  Collapse,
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
import { useReducedMotion } from "@mantine/hooks";
import type {
  CSSProperties,
  ReactNode,
  PointerEvent as ReactPointerEvent,
} from "react";
import { useEffect, useRef, useState } from "react";
import { GlareCard, Magnetic, ScrollOrb, Stats } from "~/components/effects";
import { SkillGraph } from "~/components/skill-graph";
import { Terminal } from "~/components/terminal";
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

const STATS = [
  { value: experience.length, label: "Roles" },
  { value: projects.length, label: "Projects" },
  { value: tooling.length, label: "Core tools" },
  { value: skillGroups.length, label: "Skill domains" },
];

function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const spot = useRef({ tx: 50, ty: 40, cx: 50, cy: 40, raf: 0, hover: false });

  useEffect(() => {
    return () => {
      if (spot.current.raf) cancelAnimationFrame(spot.current.raf);
    };
  }, []);

  const runLoop = () => {
    const s = spot.current;
    if (s.raf) return;
    const tick = () => {
      s.cx += (s.tx - s.cx) * 0.14;
      s.cy += (s.ty - s.cy) * 0.14;
      const el = heroRef.current;
      if (el) {
        el.style.setProperty("--mx", `${s.cx.toFixed(2)}%`);
        el.style.setProperty("--my", `${s.cy.toFixed(2)}%`);
      }
      const settled =
        Math.abs(s.tx - s.cx) < 0.05 && Math.abs(s.ty - s.cy) < 0.05;
      if (!s.hover && settled) {
        s.raf = 0;
        return;
      }
      s.raf = requestAnimationFrame(tick);
    };
    s.raf = requestAnimationFrame(tick);
  };

  const onMove = (e: ReactPointerEvent<HTMLElement>) => {
    if (reduceMotion) return;
    const el = heroRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const s = spot.current;
    s.tx = ((e.clientX - r.left) / r.width) * 100;
    s.ty = ((e.clientY - r.top) / r.height) * 100;
    if (!s.hover) {
      s.hover = true;
      el.classList.add("hero--spot");
    }
    runLoop();
  };

  const onLeave = () => {
    const el = heroRef.current;
    if (el) el.classList.remove("hero--spot");
    spot.current.hover = false;
  };

  return (
    <section
      id="hero"
      className="hero"
      ref={heroRef}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      <Container size="lg">
        <Grid
          align="center"
          style={
            { "--grid-gutter": "var(--mantine-spacing-xl)" } as CSSProperties
          }
        >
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
              <Text
                component="p"
                className="hero-hint"
                mt="md"
                visibleFrom="sm"
              >
                <kbd className="kbd">⌘K</kbd>
                to jump anywhere
              </Text>
            </Stack>
          </Grid.Col>
          <Grid.Col span={{ base: 12, md: 6 }}>
            <Terminal prompt="tim@portfolio ~ $" />
          </Grid.Col>
        </Grid>
      </Container>
    </section>
  );
}

function Section({
  id,
  num,
  children,
}: {
  id: string;
  num: string;
  children: ReactNode;
}) {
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

function SectionHeading({
  eyebrow,
  label,
}: {
  eyebrow: string;
  label: string;
}) {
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
      <Grid
        align="center"
        style={
          { "--grid-gutter": "var(--mantine-spacing-xl)" } as CSSProperties
        }
      >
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
  const [open, setOpen] = useState<number | null>(0);

  return (
    <>
      <SectionHeading eyebrow="history" label="Experience" />
      <div className="timeline">
        <span className="timeline__line" aria-hidden="true" />
        {experience.map((role, index) => {
          const isOpen = open === index;
          return (
            <div className="timeline__item" key={role.role}>
              <span
                className={`timeline__dot${index === 0 ? " is-current" : ""}`}
                aria-hidden="true"
              />
              <div className={`card timeline__card${isOpen ? " is-open" : ""}`}>
                <button
                  type="button"
                  className="timeline__head"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? null : index)}
                >
                  <span className="timeline__titles">
                    <span className="timeline__role">{role.role}</span>
                    <span className="meta">{role.organisation}</span>
                  </span>
                  <span className="timeline__side">
                    <span className="period meta">{role.period}</span>
                    <span className="timeline__chev" aria-hidden="true">
                      +
                    </span>
                  </span>
                </button>
                <Collapse expanded={isOpen}>
                  <List mt="md" spacing="xs">
                    {role.highlights.map((highlight) => (
                      <List.Item key={highlight}>{highlight}</List.Item>
                    ))}
                  </List>
                </Collapse>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}

function Education() {
  return (
    <>
      <SectionHeading eyebrow="education" label="Education" />
      <Stack gap="md">
        {education.map((item) => (
          <div className="card" key={item.degree}>
            <Group
              justify="space-between"
              align="flex-start"
              wrap="wrap"
              gap="xs"
            >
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
          </div>
        ))}
      </Stack>
    </>
  );
}

function Projects() {
  return (
    <>
      <SectionHeading eyebrow="portfolio" label="Projects" />
      <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="md">
        {projects.map((project) => (
          <GlareCard
            key={project.title}
            href={project.url}
            style={{ padding: 0 }}
          >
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
      <ScrollOrb />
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
        <SectionHeading eyebrow="stack" label="Skills" />
        <SkillGraph />
      </Section>
      <Section id="projects" num="05">
        <Projects />
      </Section>
    </>
  );
}
