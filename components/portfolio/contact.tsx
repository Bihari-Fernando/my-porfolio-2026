"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Github, Globe, Linkedin, Mail, MapPin, Phone, Send, Loader2 } from "lucide-react"
import emailjs from "@emailjs/browser"

// Initialize EmailJS once
emailjs.init(process.env.NEXT_PUBLIC_EMAILJS_KEY!)

export function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)

    const form = e.currentTarget
    const formData = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      subject: (form.elements.namedItem("subject") as HTMLInputElement).value,
      message: (form.elements.namedItem("message") as HTMLTextAreaElement).value,
    }

    try {
      await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE!,
        formData
      )

      setSubmitted(true)
    } catch (error: unknown) {
      console.error(
        "Failed to send message:",
        error instanceof Error ? error.message : String(error)
      )
      alert("Failed to send message. Please try again later.")
    }

    setIsSubmitting(false)
  }

  return (
    <section id="contact" className="section-shell">
      <div className="section-container">
        <div className="section-heading">
          <p className="section-kicker">07 / CONTACT</p>
          <h2 className="section-title">Let&apos;s connect</h2>
          <p className="section-intro">
            For software engineering opportunities, collaboration, or a
            technical conversation, feel free to reach out.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
          {/* Contact Info */}
          <div className="space-y-6">
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10">
                  <Mail aria-hidden="true" className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Email</p>
                  <a href="mailto:biharifernando00@gmail.com" className="text-foreground hover:text-primary transition-colors">
                    biharifernando00@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10">
                  <Phone aria-hidden="true" className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Phone</p>
                  <a href="tel:+94768855946" className="text-foreground transition-colors hover:text-primary">
                    +94 76 885 5946
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10">
                  <MapPin aria-hidden="true" className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Location</p>
                  <p className="text-foreground">Sri Lanka</p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-x-5 gap-y-3 border-t border-border pt-5">
              <a
                href="https://linkedin.com/in/bihari-fernando-567973262"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
              >
                <Linkedin aria-hidden="true" className="h-4 w-4" />
                LinkedIn
              </a>
              <a
                href="https://github.com/Bihari-Fernando"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
              >
                <Github aria-hidden="true" className="h-4 w-4" />
                GitHub
              </a>
              <a
                href="https://itsbihari.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
              >
                <Globe aria-hidden="true" className="h-4 w-4" />
                Portfolio
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="rounded-xl border border-border bg-card p-5 sm:p-8">
            {submitted ? (
              <div className="flex flex-col items-center justify-center h-full py-12 text-center">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  <Send aria-hidden="true" className="h-8 w-8 text-primary" />
                </div>
                <h4 className="text-xl font-semibold text-foreground mb-2">Message Sent Successfully</h4>
                <p className="text-muted-foreground">
                  Thank you for reaching out. I will respond as soon as possible.
                </p>
                <Button variant="outline" className="mt-6" onClick={() => setSubmitted(false)}>
                  Send Another Message
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">Name</label>
                    <Input id="name" name="name" placeholder="Your name" required className="bg-background" />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">Email</label>
                    <Input id="email" name="email" type="email" placeholder="your@email.com" required className="bg-background" />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-foreground mb-2">Subject</label>
                  <Input id="subject" name="subject" placeholder="Role / project discussion" required className="bg-background" />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">Message</label>
                  <Textarea id="message" name="message" placeholder="Write your message here..." rows={5} required className="bg-background resize-none" />
                </div>

                <Button type="submit" className="w-full" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="mr-2 h-4 w-4" />
                      Send Message
                    </>
                  )}
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}