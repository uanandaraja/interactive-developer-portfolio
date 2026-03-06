"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";

type Project = {
  id: string;
  title: string;
  description: string;
  image: string;
  tech: string[];
  link?: string;
};

const projects: Project[] = [
  {
    id: crypto.randomUUID(),
    title: "E-Commerce Admin Dashboard",
    description:
      "Full-featured admin dashboard with analytics, order management, and role-based access control.",
    image: "https://picsum.photos/seed/dashboard/800/600",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL"],
  },
  {
    id: crypto.randomUUID(),
    title: "Real-Time Chat Application",
    description:
      "Scalable chat platform supporting private rooms, presence indicators, and message history.",
    image: "https://picsum.photos/seed/chatapp/800/600",
    tech: ["React", "Node.js", "WebSocket", "Redis"],
  },
  {
    id: crypto.randomUUID(),
    title: "Portfolio CMS",
    description:
      "Headless CMS for managing portfolio content with markdown support and media uploads.",
    image: "https://picsum.photos/seed/cms/800/600",
    tech: ["Next.js", "Prisma", "MySQL", "Tailwind CSS"],
  },
  {
    id: crypto.randomUUID(),
    title: "API Performance Monitor",
    description:
      "Monitoring tool visualizing API latency, uptime, and error rates with interactive charts.",
    image: "https://picsum.photos/seed/monitor/800/600",
    tech: ["React", "TypeScript", "Recharts", "Express"],
  },
];

export default function Home() {
  const [activeTech, setActiveTech] = useState<string | null>(null);

  const allTech = useMemo(() => {
    const set = new Set<string>();
    projects.forEach((p) => p.tech.forEach((t) => set.add(t)));
    return Array.from(set).sort();
  }, []);

  const filteredProjects = useMemo(() => {
    if (!activeTech) return projects;
    return projects.filter((p) => p.tech.includes(activeTech));
  }, [activeTech]);

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-background">
        <div className="mx-auto max-w-6xl px-6 py-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="space-y-3">
              <h1 className="text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
                John Tan
              </h1>
              <p className="max-w-xl text-muted-foreground">
                Full-stack developer specializing in modern web applications,
                scalable backend systems, and clean user interfaces.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <Button
                variant={activeTech === null ? "default" : "secondary"}
                onClick={() => setActiveTech(null)}
                className="transition-colors duration-150"
              >
                All Projects
              </Button>
              {allTech.map((tech) => (
                <Button
                  key={tech}
                  variant={activeTech === tech ? "default" : "secondary"}
                  onClick={() =>
                    setActiveTech((prev) => (prev === tech ? null : tech))
                  }
                  className="transition-colors duration-150"
                >
                  {tech}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-12">
        {filteredProjects.length === 0 ? (
          <div className="rounded-lg border border-border bg-card p-12 text-center">
            <p className="text-muted-foreground">
              No projects found for the selected technology.
            </p>
          </div>
        ) : (
          <div className="grid gap-8 sm:grid-cols-2">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className="group flex flex-col overflow-hidden rounded-lg border border-border bg-card transition-colors duration-150 hover:border-primary"
              >
                <div className="relative aspect-video w-full overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-1 flex-col gap-4 p-6">
                  <div className="space-y-2">
                    <h2 className="text-xl font-semibold text-card-foreground">
                      {project.title}
                    </h2>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-auto flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <button
                        key={tech}
                        type="button"
                        onClick={() =>
                          setActiveTech((prev) =>
                            prev === tech ? null : tech
                          )
                        }
                        className="transition-colors duration-150"
                        aria-label={`Filter by ${tech}`}
                      >
                        <Badge
                          variant={
                            activeTech === tech ? "default" : "secondary"
                          }
                          className="cursor-pointer"
                        >
                          {tech}
                        </Badge>
                      </button>
                    ))}
                  </div>

                  <div>
                    <Button
                      variant="ghost"
                      className="mt-2 px-0 text-primary hover:text-primary/80 transition-colors duration-150"
                    >
                      View Details
                      <ExternalLink
                        className="ml-2 h-4 w-4"
                        aria-hidden="true"
                      />
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
