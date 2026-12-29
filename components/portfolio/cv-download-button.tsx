import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CVDownloadButton({
  size = "default",
  className,
}: {
  size?: "default" | "sm" | "lg";
  className?: string;
}) {
  return (
    <Button asChild size={size} className={className}>
      <a href="/resume.pdf" download>
        <Download aria-hidden="true" className="h-4 w-4" />
        Download CV
      </a>
    </Button>
  );
}
