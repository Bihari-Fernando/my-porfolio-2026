import { Github, Linkedin, Mail, Globe } from "lucide-react"

const socialLinks = [
  {
    name: "GitHub",
    href: "https://github.com/Bihari-Fernando",
    icon: Github,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/bihari-fernando-567973262",
    icon: Linkedin,
  },
  {
    name: "Portfolio",
    href: "https://itsbihari.vercel.app",
    icon: Globe,
  },
  {
    name: "Blog",
    href: "https://wiredwhizz.blogspot.com",
    icon: Globe,
  },
  {
    name: "Email",
    href: "mailto:biharifernando00@gmail.com",
    icon: Mail,
  },
]

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-border bg-card/20 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
        <div>
          <p className="text-sm text-muted-foreground">
            Designed & built by{" "}
            <span className="font-medium text-foreground">Bihari Fernando</span>
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            © {currentYear} Bihari Fernando
          </p>
        </div>
        <div className="flex items-center gap-5">
          {socialLinks.map((link) => {
            const isEmail = link.href.startsWith("mailto:")
            return (
              <a
                key={link.name}
                href={link.href}
                target={isEmail ? undefined : "_blank"}
                rel={isEmail ? undefined : "noopener noreferrer"}
                className="text-muted-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                aria-label={link.name}
              >
                <link.icon aria-hidden="true" className="h-5 w-5" />
              </a>
            )
          })}
        </div>
      </div>
    </footer>
  )
}