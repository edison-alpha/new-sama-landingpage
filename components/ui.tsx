"use client";

import { motion, type HTMLMotionProps } from "motion/react";
import { ArrowRight, ChevronRight } from "lucide-react";

/** Where the buttons point. Set NEXT_PUBLIC_APP_URL / NEXT_PUBLIC_DOCS_URL at build time to change them. */
export const APP_URL = process.env.NEXT_PUBLIC_APP_URL ?? "https://app.samafi.xyz";
export const DOCS_URL = process.env.NEXT_PUBLIC_DOCS_URL ?? "https://docs.samafi.xyz";
export const appPath = (path: string) => `${APP_URL.replace(/\/$/, "")}${path}`;

export const EASE = [0.22, 1, 0.36, 1] as const;

export function cx(...c: (string | false | null | undefined)[]) {
  return c.filter(Boolean).join(" ");
}

/** Fades and lifts its children in once they scroll into view. */
export function Reveal({
  delay = 0,
  y = 14,
  className,
  children,
  ...rest
}: { delay?: number; y?: number } & HTMLMotionProps<"div">) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: EASE }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/** Small grey chip above a section title. */
export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={cx(
        "inline-flex items-center rounded-full bg-wash2 px-3 py-1 text-[12.5px] font-medium tracking-tight text-ink2",
        className,
      )}
    >
      {children}
    </span>
  );
}

/** Centred section heading: chip, two-line title and a short lead. */
export function SectionHead({
  eyebrow,
  title,
  lead,
  className,
  dark,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  className?: string;
  dark?: boolean;
}) {
  return (
    <Reveal className={cx("mx-auto max-w-3xl text-center", className)}>
      {eyebrow && <Eyebrow className={dark ? "bg-white/10 text-white/70" : undefined}>{eyebrow}</Eyebrow>}
      <h2 className={cx("display mt-5 text-[40px] sm:text-[60px]", dark ? "text-white" : "text-ink")}>{title}</h2>
      {lead && (
        <p className={cx("mx-auto mt-5 max-w-xl text-[16.5px] leading-relaxed", dark ? "text-white/60" : "text-ink2")}>
          {lead}
        </p>
      )}
    </Reveal>
  );
}

export function PrimaryButton({
  href,
  children,
  arrow = "chevron",
  className,
}: {
  href: string;
  children: React.ReactNode;
  arrow?: "chevron" | "right" | "none";
  className?: string;
}) {
  return (
    <a
      href={href}
      className={cx(
        "group relative inline-flex h-[52px] items-center gap-3 overflow-hidden rounded-full bg-ac pl-7 pr-5 text-[17px] font-medium tracking-[-0.03em] text-white shadow-[inset_0_0_18px_rgba(255,255,255,0.14),inset_0_-4px_10px_rgba(140,30,0,0.25)] transition-[background-color,transform] duration-200 hover:bg-acdeep active:scale-[0.98]",
        className,
      )}
    >
      {children}
      {arrow === "chevron" && <ChevronRight strokeWidth={2.5} className="size-5 transition-transform group-hover:translate-x-0.5" />}
      {arrow === "right" && <ArrowRight strokeWidth={2.5} className="size-5 transition-transform group-hover:translate-x-0.5" />}
    </a>
  );
}

export function GhostButton({
  href,
  children,
  className,
  dark,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
  dark?: boolean;
}) {
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noreferrer" : undefined}
      className={cx(
        "inline-flex h-[52px] items-center rounded-full px-8 text-[17px] font-medium tracking-[-0.03em] transition-colors duration-200 active:scale-[0.98]",
        dark ? "bg-white/15 text-white hover:bg-white/25" : "bg-wash2 text-ink hover:bg-line",
        className,
      )}
    >
      {children}
    </a>
  );
}

export const TOKEN_FILE: Record<string, string> = {
  USDC: "usdc",
  NVDAx: "nvdax",
  TSLAx: "tslax",
  AAPLx: "aaplx",
  MSFTx: "msftx",
  GOOGLx: "googlx",
  AMZNx: "amznx",
  METAx: "metax",
  AMDx: "amdx",
  CVXx: "cvxx",
  XOMx: "xomx",
  ORCLx: "orclx",
  AVGOx: "avgox",
  JNJx: "jnjx",
  UNHx: "unhx",
  SPYx: "spyx",
  QQQx: "qqqx",
  COINx: "coinx",
  PLTRx: "pltrx",
  NFLXx: "nflxx",
};
export type Sym = keyof typeof TOKEN_FILE;

/** Round token logo from the bundled CoinGecko artwork. */
export function Token({ s, size = 28, className }: { s: Sym; size?: number; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/tokens/${TOKEN_FILE[s]}.png`}
      width={size}
      height={size}
      alt={s}
      loading="lazy"
      className={cx("shrink-0 rounded-full bg-card object-cover", className)}
      style={{ width: size, height: size }}
    />
  );
}

export function TokenStack({ list, size = 22, ring = "ring-card" }: { list: Sym[]; size?: number; ring?: string }) {
  return (
    <span className="flex">
      {list.map((s, i) => (
        <Token key={s} s={s} size={size} className={cx("ring-2", ring, i > 0 && "-ml-1.5")} />
      ))}
    </span>
  );
}

/** The grey rounded card every bento and product tile sits in. */
export function Tile({
  className,
  children,
  as: Tag = "div",
}: {
  className?: string;
  children: React.ReactNode;
  as?: "div" | "a";
}) {
  return (
    <Tag
      className={cx(
        "relative overflow-hidden rounded-[22px] border border-line bg-card shadow-[0_1px_0_rgba(17,17,20,0.03)]",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
