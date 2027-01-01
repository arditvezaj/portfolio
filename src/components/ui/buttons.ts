const base = "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 font-semibold";

export const buttonStyles = {
  primary: `${base} bg-accent text-on-accent transition-[filter] hover:brightness-[1.07] active:brightness-95`,
  secondary: `${base} border-2 border-ink text-ink transition-colors hover:bg-ink hover:text-ground`,
};
