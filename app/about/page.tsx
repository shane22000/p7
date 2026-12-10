import Image from "next/image";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const skills = [
  "C Programming",
  "C++ Programming",
  "Python",
  "JavaScript",
  "HTML",
  "CSS",
  "React",
  "Next.js",
  "Tailwind CSS",
  "MySQL",
];

const interests = [
  "Technology",
  "Programming",
  "Web Development",
];

const projects = [
  "School Programming Projects",
  "Database Systems",
  "Backend API Projects",
];

export default function About() {
  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Top Hero Banner Card */}
      <Card className="overflow-hidden border-border/60 bg-gradient-to-br from-background via-background to-primary/5">
        <CardContent className="p-6 sm:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            {/* Profile Picture + Heading */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
              <div className="relative h-32 w-32 sm:h-40 sm:w-40 shrink-0 overflow-hidden rounded-2xl border-2 border-primary/20 shadow-md">
                <Image
                  src="/profile.jpeg"
                  alt="Ma. Kianne Shane B. Vasquez"
                  fill
                  unoptimized
                  className="object-cover"
                  priority
                />
              </div>

              <div className="space-y-2">
                <Badge variant="secondary" className="mb-1">
                  Personal Information
                </Badge>
                <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
                  About Me
                </h1>
                <p className="text-muted-foreground max-w-md">
                  Get to know me, my background, skills, and goals.
                </p>
              </div>
            </div>

            {/* Compact Personal Info Box */}
            <div className="grid grid-cols-1 gap-2.5 rounded-xl border border-border/60 bg-muted/40 p-4 text-sm min-w-[270px]">
              <div>
                <span className="text-xs uppercase tracking-wider text-muted-foreground block">
                  Name
                </span>
                <span className="font-semibold text-foreground">
                  Ma. Kianne Shane B. Vasquez
                </span>
              </div>
              <div>
                <span className="text-xs uppercase tracking-wider text-muted-foreground block">
                  Location
                </span>
                <span className="font-medium text-foreground">
                  Bagong Sirang, Pili, Camarines Sur
                </span>
              </div>
              <div>
                <span className="text-xs uppercase tracking-wider text-muted-foreground block">
                  Course
                </span>
                <span className="font-medium text-foreground">
                  Bachelor of Science in Information Technology (BSIT)
                </span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Main 2-Column Asymmetric Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        {/* Left / Primary Column (2/3 width): My Story */}
        <div className="lg:col-span-2 flex">
          <Card className="w-full flex flex-col justify-between">
            <CardHeader>
              <CardTitle className="text-xl">My Story</CardTitle>
            </CardHeader>

            <CardContent className="space-y-5 text-muted-foreground leading-relaxed text-base flex-1 flex flex-col justify-center">
              <p>
                Hello! I am Ma. Kianne Shane B. Vasquez, a
                Bachelor of Science in Information Technology
                student from Bagong Sirang, Pili, Camarines Sur.
                I am a hardworking, friendly, and curious person
                who enjoys learning new things, especially about
                technology and computers.
              </p>

              <p>
                I am interested in programming, technology, and
                web development. I have been learning different
                programming languages such as C, C++, Python,
                and JavaScript. I also explore web development
                using HTML, CSS, React, Next.js, and Tailwind CSS,
                as well as database management using MySQL.
              </p>

              <p>
                Throughout my studies, I have worked on different
                school programming projects, database systems,
                and backend API projects. These experiences help
                me develop my technical knowledge, problem-solving
                abilities, and confidence in creating applications.
              </p>

              <p>
                My short-term goal is to improve my programming
                and technical skills. In the future, I aspire to
                become a successful Software Developer, work
                abroad, and build a successful career in the
                Information Technology industry.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Right / Secondary Column (1/3 width): Motto, Skills, Projects, Personality, Interests */}
        <div className="space-y-6">
          {/* Personal Motto */}
          <Card className="border-primary/20 bg-primary/[0.03]">
            <CardHeader className="pb-2">
              <CardTitle className="text-base text-primary">
                My Personal Motto
              </CardTitle>
            </CardHeader>

            <CardContent>
              <p className="text-base font-medium italic text-foreground leading-relaxed">
                &ldquo;Never stop learning and believing in yourself.&rdquo;
              </p>
            </CardContent>
          </Card>

          {/* Skills & Technologies */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Skills &amp; Technologies</CardTitle>
            </CardHeader>

            <CardContent>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <Badge
                    key={skill}
                    variant="secondary"
                    className="text-xs px-3 py-1"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* My Projects */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">My Projects</CardTitle>
            </CardHeader>

            <CardContent>
              <div className="flex flex-col gap-2">
                {projects.map((project) => (
                  <div
                    key={project}
                    className="rounded-lg border border-border/60 bg-muted/40 px-3 py-2 text-sm font-medium text-foreground"
                  >
                    {project}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Personality */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Personality</CardTitle>
            </CardHeader>

            <CardContent>
              <div className="flex flex-wrap gap-2">
                {["Hardworking", "Friendly", "Curious"].map((item) => (
                  <Badge key={item} variant="outline">
                    {item}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* My Interests */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">My Interests</CardTitle>
            </CardHeader>

            <CardContent>
              <div className="flex flex-wrap gap-2">
                {interests.map((interest) => (
                  <Badge key={interest} variant="secondary">
                    {interest}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Bottom Centered Full-Width Card: Goals & Dreams */}
      <Card>
        <CardHeader className="text-center">
          <CardTitle className="text-xl">Goals &amp; Dreams</CardTitle>
        </CardHeader>

        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
            <div className="rounded-xl border border-border/60 bg-muted/30 p-5 space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                Short-Term Goal
              </p>
              <p className="text-sm text-foreground leading-relaxed">
                Improve my programming and technical skills.
              </p>
            </div>

            <div className="rounded-xl border border-border/60 bg-muted/30 p-5 space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                Future Career
              </p>
              <p className="text-sm text-foreground leading-relaxed">
                Become a Software Developer.
              </p>
            </div>

            <div className="rounded-xl border border-border/60 bg-muted/30 p-5 space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                Biggest Dream
              </p>
              <p className="text-sm text-foreground leading-relaxed">
                Work abroad and become successful in the IT industry.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}