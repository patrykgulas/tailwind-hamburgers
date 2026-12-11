import { Customizer } from "./Customizer";
import { GithubLogo } from "./GithubLogo";
import { ArrowRightIcon } from "./icons";
import { NPMLogo } from "./NPMLogo";

const REPO_URL = "https://github.com/patrykgulas/tailwind-hamburgers";

export const Hero = () => (
  <header className="bg-page bg-[radial-gradient(ellipse_55%_80%_at_78%_52%,#203862,transparent)] px-6 pt-12 pb-14 lg:py-16">
    <div className="mx-auto grid max-w-[1240px] items-center gap-10 lg:grid-cols-[minmax(0,560px)_minmax(0,596px)] lg:justify-between lg:gap-16">
      <div>
        <h1 className="font-display text-[40px] leading-[1.12] font-medium tracking-[-0.05em] sm:text-[56px]">
          <span className="bg-linear-to-r from-[#D4DEFF] to-sky-300 bg-clip-text text-transparent">
            Tailwind hamburger
          </span>
          <br />
          <span className="text-sky-300">menus.</span>
        </h1>
        <p className="mt-5 max-w-[560px] text-lg leading-[1.46] tracking-[-0.3px] text-soft sm:text-[22px]">
          Lightweight, zero-dependency, animated hamburger menus built on top
          of Tailwind CSS.
        </p>

        <div className="mt-8 flex flex-wrap gap-3 lg:mt-10">
          <a
            href="#getting-started"
            className="flex h-12 items-center gap-2 rounded-full bg-sky-300 px-5 font-semibold tracking-[-0.3px] text-page transition-colors hover:bg-sky-200 focus:outline-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300/50 active:bg-sky-400"
          >
            Get started
            <ArrowRightIcon className="size-[17px]" />
          </a>
          <a
            href={REPO_URL}
            target="_blank"
            rel="noreferrer"
            className="flex h-12 items-center gap-2.5 rounded-full bg-chip px-5 font-medium tracking-[-0.4px] text-white transition-colors hover:bg-[#33435d] focus:outline-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/50"
          >
            <GithubLogo className="size-5" />
            View on GitHub
          </a>
        </div>

        <dl className="mt-7 flex gap-x-12 sm:gap-x-0">
          <div className="flex flex-col-reverse gap-1 sm:w-48">
            <dt className="text-sm text-soft sm:text-[15px]">GitHub stars</dt>
            <dd className="flex items-center gap-2.5 text-[23px] font-semibold tracking-[-0.7px] text-white">
              <GithubLogo className="size-[21px]" />
              100+
            </dd>
          </div>
          <div className="flex flex-col-reverse gap-1">
            <dt className="text-sm text-soft sm:text-[15px]">
              Monthly downloads
            </dt>
            <dd className="flex items-center gap-2.5 text-[23px] font-semibold tracking-[-0.7px] text-white">
              <NPMLogo className="h-[15px] w-9" />
              10k+
            </dd>
          </div>
        </dl>
      </div>

      <Customizer />
    </div>
  </header>
);
