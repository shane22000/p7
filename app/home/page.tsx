
import Link from "next/link";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Code2,
  GraduationCap,
  Database,
  Laptop,
  Mail,
  MapPin,
  ArrowRight,
  FolderCode,
} from "lucide-react";

const skills = [
  "C",
  "C++",
  "Python",
  "JavaScript",
  "HTML",
  "CSS",
  "React",
  "Next.js",
  "Tailwind CSS",
  "MySQL",
];

const projects = [
  {
    title: "Programming Projects",
    description:
      "School programming activities and projects using C, C++, and Python.",
    icon: Code2,
  },
  {
    title: "Database Systems",
    description:
      "Database projects involving MySQL, table relationships, and SQL queries.",
    icon: Database,
  },
  {
    title: "Backend API Projects",
    description:
      "Backend development projects involving APIs, CRUD operations, and database connections.",
    icon: Laptop,
  },
];

export default function Home() {
  return (
    <main className="min-h-screen">

      {/* Hero Section */}
      <section className="max-w-5xl mx-auto px-6 py-24">
        <div className="space-y-6">

          <Badge variant="secondary">
            BSIT Student | Aspiring Software Developer
          </Badge>

          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
            Hello, I'm{" "}
            <span className="text-primary">
              Ma. Kianne Shane B. Vasquez
            </span>
          </h1>

          <p className="text-muted-foreground text-lg max-w-2xl leading-relaxed">
            Welcome to my personal portfolio! I am a hardworking,
            friendly, and curious Information Technology student
            from Bagong Sirang, Pili, Camarines Sur. I am passionate
            about technology, programming, and web development.
            I enjoy learning new skills and creating projects
            that help me grow as a future software developer.
          </p>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/about"
              className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-medium text-primary-foreground hover:opacity-90"
            >
              About Me <ArrowRight size={16} />
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-md border px-5 py-3 text-sm font-medium hover:bg-accent"
            >
              Contact Me <Mail size={16} />
            </Link>
          </div>

          <div className="flex items-center gap-2 text-sm text-muted-foreground pt-3">
            <MapPin size={16} />
            Bagong Sirang, Pili, Camarines Sur
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="max-w-5xl mx-auto px-6 py-12">
        <div className="mb-6">
          <h2 className="text-2xl font-bold">
            My Technical Skills
          </h2>
          <p className="text-muted-foreground mt-2">
            Technologies and programming languages I have studied.
          </p>
        </div>

        <Card>
          <CardContent className="p-6 flex flex-wrap gap-3">
            {skills.map((skill) => (
              <Badge
                key={skill}
                variant="secondary"
                className="px-4 py-2 text-sm"
              >
                {skill}
              </Badge>
            ))}
          </CardContent>
        </Card>
      </section>

      {/* Projects Section */}
      <section className="max-w-5xl mx-auto px-6 py-12">
        <div className="mb-6">
          <h2 className="text-2xl font-bold">My Projects</h2>
          <p className="text-muted-foreground mt-2">
            Some of the projects I have worked on as an IT student.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {projects.map((project) => {
            const Icon = project.icon;

            return (
              <Card key={project.title}>
                <CardHeader>
                  <div className="mb-3 w-fit rounded-lg bg-primary/10 p-3 text-primary">
                    <Icon size={25} />
                  </div>
                  <CardTitle className="text-lg">
                    {project.title}
                  </CardTitle>
                </CardHeader>

                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {project.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Education Section */}
      <section className="max-w-5xl mx-auto px-6 py-12">
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <GraduationCap className="text-primary" size={28} />
              <CardTitle>My Education</CardTitle>
            </div>
          </CardHeader>

          <CardContent className="space-y-4">
            <div>
              <h3 className="font-semibold">
                Naga College Foundation
              </h3>
              <p className="text-sm text-muted-foreground">
                Bachelor of Science in Information Technology (BSIT)
              </p>
              <Badge variant="secondary" className="mt-2">
                College
              </Badge>
            </div>

            <Link
              href="/education"
              className="inline-flex items-center gap-2 text-sm font-medium hover:underline"
            >
              View Education <ArrowRight size={16} />
            </Link>
          </CardContent>
        </Card>
      </section>

      {/* Contact Section */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <Card>
          <CardContent className="p-8 text-center space-y-4">
            <FolderCode size={35} className="mx-auto text-primary" />

            <h2 className="text-2xl font-bold">
              Let's Connect!
            </h2>

            <p className="text-muted-foreground max-w-xl mx-auto">
              Thank you for visiting my portfolio. Feel free to
              contact me if you want to connect or learn more
              about my projects and interests.
            </p>

            <p className="font-medium text-sm">
              mksvasquez@gbox.ncf.edu.ph
            </p>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-medium text-primary-foreground hover:opacity-90"
            >
              Get In Touch <ArrowRight size={16} />
            </Link>
          </CardContent>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t py-6 text-center text-sm text-muted-foreground">
        © 2026 Ma. Kianne Shane B. Vasquez. All Rights Reserved.
      </footer>

    </main>
  );
}
