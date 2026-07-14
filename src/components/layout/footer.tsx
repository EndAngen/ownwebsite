import { siteConfig } from "@/lib/data";

export function Footer() {
  return (
    <footer className="relative border-t border-border py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-center sm:flex-row sm:text-left">
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} {siteConfig.name}. All rights
          reserved.
        </p>
        <p className="text-sm text-muted-foreground">
          Built with Next.js + Tailwind CSS.
        </p>
      </div>
    </footer>
  );
}
