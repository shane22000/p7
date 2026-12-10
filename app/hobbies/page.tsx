
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import {
  Music,
  Film,
  Bike,
  Laptop,
  Code,
  Gamepad2,
} from "lucide-react";

const hobbies = [
  {
    title: "Listening to Music",
    icon: Music,
    description:
      "I enjoy listening to different kinds of music during my free time. It helps me relax, feel motivated, and enjoy my day.",
  },
  {
    title: "Watching Movies",
    icon: Film,
    description:
      "I love watching movies during my free time, especially stories that are entertaining, inspiring, and enjoyable.",
  },
  {
    title: "Motorcycle Riding",
    icon: Bike,
    description:
      "I enjoy riding motorcycles and exploring different places. It is one of the activities I find exciting and enjoyable.",
  },
  {
    title: "Technology",
    icon: Laptop,
    description:
      "I am interested in technology and enjoy discovering new innovations, applications, and how computers work.",
  },
  {
    title: "Programming",
    icon: Code,
    description:
      "I enjoy practicing programming and learning different languages such as C, C++, Python, and JavaScript to improve my skills.",
  },
  {
    title: "Online Games",
    icon: Gamepad2,
    description:
      "I enjoy playing online games during my free time as a way to relax, have fun, and challenge myself.",
  },
];

export default function Hobbies() {
  return (
    <div className="space-y-8 max-w-4xl mx-auto">

      {/* Page Heading */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          Hobbies & Interests
        </h1>

        <p className="text-muted-foreground mt-1">
          Things I enjoy doing and exploring during my free time.
        </p>
      </div>

      {/* Hobbies Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {hobbies.map((hobby) => {
          const Icon = hobby.icon;

          return (
            <Card
              key={hobby.title}
              className="hover:shadow-md transition-shadow"
            >
              <CardHeader>
                <div className="flex items-center gap-3">

                  <div className="p-2.5 bg-primary/10 rounded-lg text-primary">
                    <Icon className="h-5 w-5" />
                  </div>

                  <CardTitle className="text-lg">
                    {hobby.title}
                  </CardTitle>

                </div>
              </CardHeader>

              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {hobby.description}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

    </div>
  );
}
