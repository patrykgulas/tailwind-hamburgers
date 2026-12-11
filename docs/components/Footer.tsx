import { GithubLogo } from "./GithubLogo";
import { ArrowUpRightIcon } from "./icons";
import { NPMLogo } from "./NPMLogo";

const links = [
  {
    label: "GitHub",
    href: "https://github.com/patrykgulas/tailwind-hamburgers",
    logo: <GithubLogo className="size-[18px]" />,
  },
  {
    label: "npm",
    href: "https://www.npmjs.com/package/tailwind-hamburgers",
    logo: <NPMLogo className="h-3 w-[30px]" />,
  },
];

export const Footer = () => (
  <footer className="border-t border-line bg-footer px-6 py-8">
    <div className="mx-auto flex max-w-[1240px] flex-col-reverse gap-6 sm:flex-row sm:items-center sm:justify-between">
      <p className="flex flex-wrap items-center gap-2 text-sm text-muted">
        <span>
          Created by{" "}
          <a
            href="https://patrykgulas.com"
            target="_blank"
            rel="noreferrer"
            className="font-medium text-white hover:underline"
          >
            @patrykgulas
          </a>
        </span>
        <span aria-hidden="true">·</span>
        <span>MIT License</span>
      </p>

      <nav aria-label="Project links" className="flex gap-7">
        {links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noreferrer"
            className="group flex items-center gap-2 text-[15px] text-white"
          >
            {link.logo}
            <span className="group-hover:underline">{link.label}</span>
            <ArrowUpRightIcon className="size-3.5 text-muted transition-colors group-hover:text-white" />
          </a>
        ))}
      </nav>
    </div>
  </footer>
);
