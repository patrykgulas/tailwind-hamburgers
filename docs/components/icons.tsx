type IconProps = { className?: string };

const Stroke = ({
  className,
  children,
}: IconProps & { children: React.ReactNode }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    {children}
  </svg>
);

export const ArrowRightIcon = ({ className }: IconProps) => (
  <Stroke className={className}>
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </Stroke>
);

export const ArrowUpRightIcon = ({ className }: IconProps) => (
  <Stroke className={className}>
    <path d="M7 7h10v10" />
    <path d="M7 17 17 7" />
  </Stroke>
);

export const CopyIcon = ({ className }: IconProps) => (
  <Stroke className={className}>
    <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
    <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
  </Stroke>
);

export const CheckIcon = ({ className }: IconProps) => (
  <Stroke className={className}>
    <path d="M20 6 9 17l-5-5" />
  </Stroke>
);
