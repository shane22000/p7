
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { GraduationCap, Award } from "lucide-react";

const educationList = [
  {
    degree: "Bachelor of Science in Information Technology (BSIT)",
    institution: "Naga College Foundation",
    period: "Present",
    description:
      "Currently pursuing a degree in Information Technology, learning programming, web development, database management, and other areas of technology.",
    achievements: [
      "Learning C, C++, Python, and JavaScript",
      "Exploring Web Development",
      "Working on Database Systems",
      "Developing Backend API Projects",
    ],
  },
  {
    degree: "Senior High School",
    institution: "Colegio de San Rafael School",
    period: "Completed",
    description:
      "Completed Senior High School under the Accountancy, Business, and Management (ABM) strand.",
    achievements: [
      "Accountancy, Business, and Management (ABM)",
      "Developed communication and analytical skills",
      "Gained knowledge in business and management",
    ],
  },
  {
    degree: "Junior High School",
    institution: "Dona Basilia S. Quilon Memorial High School",
    period: "Completed",
    description:
      "Completed junior high school education and gained foundational academic knowledge and skills.",
    achievements: [
      "Completed Junior High School",
      "Developed teamwork and communication skills",
    ],
  },
  {
    degree: "Elementary Education",
    institution: "Del Rosario Elementary School",
    period: "Completed",
    description:
      "Completed elementary education and built the foundation for my academic journey.",
    achievements: [
      "Completed Elementary Education",
      "Developed basic academic and social skills",
    ],
  },
];

export default function Education() {
  return (
    <div className="space-y-8 max-w-3xl mx-auto">

      {/* Page Heading */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          Education
        </h1>

        <p className="text-muted-foreground mt-1">
          My academic background, educational journey, and learning experiences.
        </p>
      </div>

      {/* Education List */}
      <div className="space-y-6">
        {educationList.map((item, idx) => (
          <Card key={idx}>
            <CardHeader>
              <div className="flex items-start justify-between gap-4">

                <div className="flex items-center gap-3">
                  <div className="p-2 bg-primary/10 rounded-lg text-primary">
                    <GraduationCap className="h-6 w-6" />
                  </div>

                  <div>
                    <CardTitle className="text-xl">
                      {item.degree}
                    </CardTitle>

                    <CardDescription>
                      {item.institution}
                    </CardDescription>
                  </div>
                </div>

                <span className="text-sm font-medium text-muted-foreground whitespace-nowrap">
                  {item.period}
                </span>

              </div>
            </CardHeader>

            <CardContent className="space-y-4">

              <p className="text-muted-foreground leading-relaxed">
                {item.description}
              </p>

              <div>
                <h4 className="text-sm font-semibold flex items-center gap-1.5 mb-2">
                  <Award className="h-4 w-4 text-primary" />
                  Key Highlights
                </h4>

                <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                  {item.achievements.map((ach, i) => (
                    <li key={i}>{ach}</li>
                  ))}
                </ul>
              </div>

            </CardContent>
          </Card>
        ))}
      </div>

    </div>
  );
}
