
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

import {
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";

export default function Contact() {
  return (
    <div className="space-y-8 max-w-4xl mx-auto">

      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          Contact Me
        </h1>

        <p className="text-muted-foreground mt-1">
          Have a question, collaboration idea, or project in mind?
          Feel free to get in touch with me!
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {/* Contact Information */}
        <div className="space-y-4">

          <Card>
            <CardContent className="p-4 flex items-center gap-3">
              <Mail className="h-5 w-5 text-primary" />
              <div>
                <p className="text-xs text-muted-foreground font-medium">
                  Email
                </p>
                <a
                  href="mailto:mksvasquez@gbox.ncf.edu.ph"
                  className="text-sm font-semibold hover:underline"
                >
                  mksvasquez@gbox.ncf.edu.ph
                </a>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4 flex items-center gap-3">
              <Phone className="h-5 w-5 text-primary" />
              <div>
                <p className="text-xs text-muted-foreground font-medium">
                  Phone
                </p>
                <a
                  href="tel:09124895534"
                  className="text-sm font-semibold hover:underline"
                >
                  09124895534
                </a>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4 flex items-center gap-3">
              <MapPin className="h-5 w-5 text-primary" />
              <div>
                <p className="text-xs text-muted-foreground font-medium">
                  Location
                </p>
                <p className="text-sm font-semibold">
                  Bagong Sirang, Pili, Camarines Sur
                </p>
              </div>
            </CardContent>
          </Card>

        </div>

        {/* Contact Form */}
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Send Me a Message</CardTitle>
            <CardDescription>
              Fill out the form below and I'll get back to you soon.
            </CardDescription>
          </CardHeader>

          <CardContent>
            <form
              action="mailto:mksvasquez@gbox.ncf.edu.ph"
              method="POST"
              encType="text/plain"
              className="space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium">
                    Name
                  </label>
                  <Input
                    id="name"
                    name="Name"
                    placeholder="Enter your name"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium">
                    Email
                  </label>
                  <Input
                    id="email"
                    name="Email"
                    type="email"
                    placeholder="Enter your email"
                    required
                  />
                </div>

              </div>

              <div className="space-y-2">
                <label htmlFor="subject" className="text-sm font-medium">
                  Subject
                </label>
                <Input
                  id="subject"
                  name="Subject"
                  placeholder="Project Inquiry / Hello"
                  required
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium">
                  Message
                </label>
                <Textarea
                  id="message"
                  name="Message"
                  rows={4}
                  placeholder="Write your message here..."
                  required
                />
              </div>

              <Button type="submit" className="w-full sm:w-auto">
                <Send className="mr-2 h-4 w-4" />
                Send Message
              </Button>

            </form>
          </CardContent>
        </Card>

      </div>
    </div>
  );
}
