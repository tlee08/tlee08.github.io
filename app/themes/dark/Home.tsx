import {
  Anchor,
  Badge,
  Container,
  Group,
  Image,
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

const SECTION_META: Record<string, { index: string; label: string }> = {
  about: { index: "01", label: "About" },
  experience: { index: "02", label: "Experience" },
  education: { index: "03", label: "Education" },
  skills: { index: "04", label: "Skills" },
  projects: { index: "05", label: "Projects" },
};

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

function SocialIcon({ label }: { label: string }) {
  if (label === "GitHub") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
      </svg>
    );
  }
  if (label === "LinkedIn") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
      </svg>
    );
  }
  return null;
}

function SectionHeading({ id }: { id: string }) {
  const meta = SECTION_META[id];
  return (
    <header className="section-head">
      <p className="eyebrow" aria-hidden="true">
        <span className="eyebrow__num">{meta.index}</span>
        {" / 05"}
      </p>
      <Title order={2}>{meta.label}</Title>
    </header>
  );
}

function Hero() {
  return (
    <div className="hero">
      <div className="hero__glow" aria-hidden="true" />
      <Container size="lg">
        <Stack align="center" gap="md" className="hero__content">
          <Title order={1} className="hero__name">
            {identity.name}
          </Title>
          <Text className="hero__tagline" ta="center" maw={680}>
            {identity.tagline}
          </Text>
          <Group gap="sm" className="hero__links">
            {socials.map((social) => (
              <Anchor
                key={social.label}
                className="pill-link"
                href={social.url}
                target="_blank"
                rel="noreferrer"
                underline="never"
              >
                <SocialIcon label={social.label} />
                {social.label}
              </Anchor>
            ))}
          </Group>
        </Stack>
      </Container>
    </div>
  );
}

function About() {
  return (
    <Container size="lg" className="section">
      <SectionHeading id="about" />
      <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="lg" verticalSpacing="lg">
        <Stack gap="md">
          {identity.about.map((paragraph) => (
            <Text key={paragraph}>{paragraph}</Text>
          ))}
        </Stack>
        <Image
          src={identity.headshot.src}
          alt={identity.headshot.alt}
          radius="md"
          className="about-image"
        />
      </SimpleGrid>
    </Container>
  );
}

function Experience() {
  return (
    <Container size="lg" className="section">
      <SectionHeading id="experience" />
      <Stack gap="md">
        {experience.map((role) => (
          <div className="card" key={role.role}>
            <Group
              justify="space-between"
              align="flex-start"
              wrap="wrap"
              gap="xs"
            >
              <div>
                <Title order={3} className="card-title">
                  {role.role}
                </Title>
                <Text className="card-sub" size="sm">
                  {role.organisation}
                </Text>
              </div>
              <Text className="period" size="sm">
                {role.period}
              </Text>
            </Group>
            <ul className="highlights">
              {role.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          </div>
        ))}
      </Stack>
    </Container>
  );
}

function Education() {
  return (
    <Container size="lg" className="section">
      <SectionHeading id="education" />
      <Stack gap="md">
        {education.map((item) => (
          <div className="card" key={item.degree}>
            <Group
              justify="space-between"
              align="flex-start"
              wrap="wrap"
              gap="xs"
            >
              <div>
                <Title order={3} className="card-title">
                  {item.degree}
                  {item.field !== "—" && (
                    <Text span className="card-field">
                      {" "}
                      · {item.field}
                    </Text>
                  )}
                </Title>
                <Text className="card-sub" size="sm">
                  {item.institution}
                </Text>
                <Text className="period" size="sm">
                  {item.period}
                </Text>
              </div>
              <span className="chip">{item.result}</span>
            </Group>
          </div>
        ))}
      </Stack>
    </Container>
  );
}

function Skills() {
  return (
    <Container size="lg" className="section">
      <SectionHeading id="skills" />
      <SimpleGrid cols={{ base: 1, sm: 3 }} spacing="lg" verticalSpacing="lg">
        {skillGroups.map((group) => (
          <div className="card" key={group.category}>
            <Title order={3} className="card-title" mb="sm">
              {group.category}
            </Title>
            <ul className="highlights">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </SimpleGrid>
      <Group gap="xs" className="tooling">
        {tooling.map((tool) => (
          <span className="chip" key={tool}>
            {tool}
          </span>
        ))}
      </Group>
    </Container>
  );
}

function Projects() {
  return (
    <Container size="lg" className="section">
      <SectionHeading id="projects" />
      <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="lg" verticalSpacing="lg">
        {projects.map((project) => (
          <a
            className="card project-card"
            key={project.title}
            href={project.url}
            target="_blank"
            rel="noreferrer"
          >
            <Image
              src={project.image}
              alt={project.alt}
              className="project-image"
              fit="cover"
              height={220}
            />
            <div className="project-body">
              <Title order={3} className="card-title">
                {project.title}
              </Title>
              <Text className="card-sub" size="sm">
                {project.description}
              </Text>
              <Group gap="xs" mt="sm">
                {project.tags.map((tag) => (
                  <Badge key={tag} size="sm" variant="light">
                    {tag}
                  </Badge>
                ))}
              </Group>
              <span className="project-link">View project →</span>
            </div>
          </a>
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
      <section id="about">
        <About />
      </section>
      <section id="experience">
        <Experience />
      </section>
      <section id="education">
        <Education />
      </section>
      <section id="skills">
        <Skills />
      </section>
      <section id="projects">
        <Projects />
      </section>
    </>
  );
}
