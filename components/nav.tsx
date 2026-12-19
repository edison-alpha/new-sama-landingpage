"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { Menu, X } from "lucide-react";
import { APP_URL, DOCS_URL, EASE, cx } from "@/components/ui";

const LINKS = [
  { label: "How it works", href: "#how" },
  { label: "Features", href: "#features" },
  { label: "Products", href: "#products" },
  { label: "FAQ", href: "#faq" },
  { label: "Docs", href: DOCS_URL },
  { label: "Faucet", href: `${APP_URL}/faucet` },
];

const external = (href: string) => (href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {});

/** Floating pill navigation, centred at the top of the page. */
export function Nav() {
  const { scrollY } = useScroll();
  const [stuck, setStuck] = useState(false);
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setStuck(y > 24));

  // Hide the bar while the page is moving, bring it back once scrolling stops.
  useEffect(() => {
    let t: ReturnType<typeof setTimeout>;
    const onScroll = () => {
      if (window.scrollY > 80 && !open) setHidden(true);
      clearTimeout(t);
      t = setTimeout(() => setHidden(false), 200);
    };
    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      removeEventListener("scroll", onScroll);
      clearTimeout(t);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const close = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", close);
    return () => removeEventListener("keydown", close);
  }, [open]);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-3 z-50 px-3 sm:top-4">
      <motion.nav
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: hidden ? -90 : 0, opacity: hidden ? 0 : 1 }}
        transition={{ duration: hidden ? 0.25 : 0.45, ease: EASE }}
        className={cx(
          "pointer-events-auto mx-auto flex h-[58px] items-center gap-2 rounded-full border p-1.5 transition-[max-width,background-color,box-shadow,border-color,backdrop-filter] duration-500 ease-out",
          stuck
            ? "w-fit max-w-full border-line bg-bg/85 shadow-[0_12px_40px_-12px_rgba(17,17,20,0.28)] backdrop-blur-xl"
            : "w-full max-w-[1120px] border-transparent bg-transparent px-2 shadow-none",
        )}
      >
        <a href="#top" aria-label="SAMA home" className="relative flex h-12 shrink-0 items-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/brand/sama-logo-color-on-dark.svg"
            alt="SAMA"
            className={cx("h-[22px] w-auto pl-3 pr-2 transition-all duration-500", stuck ? "pointer-events-none absolute left-0 scale-75 opacity-0" : "opacity-100")}
          />
          <span
            className={cx(
              "absolute left-0 grid size-12 place-items-center rounded-full bg-ac shadow-[inset_0_-6px_12px_rgba(140,30,0,0.35)] transition-all duration-500",
              stuck ? "scale-100 opacity-100" : "pointer-events-none scale-50 opacity-0",
            )}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/sama-mark-white.svg" alt="" className="h-[18px] w-auto" />
          </span>
          <span className={cx("transition-[width] duration-500", stuck ? "w-12" : "w-0")} />
        </a>

        <ul className={cx("hidden items-center justify-center md:flex", !stuck && "flex-1")}>
          {LINKS.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                {...external(l.href)}
                className="whitespace-nowrap rounded-full px-3.5 py-2 text-[14.5px] font-medium text-ink transition-colors hover:bg-wash2"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <span className={cx("md:hidden", stuck ? "w-4" : "flex-1")} />

        <a
          href={APP_URL}
          className="inline-flex h-12 shrink-0 items-center rounded-full bg-ac px-5 text-[14.5px] font-semibold text-white shadow-[inset_0_-6px_12px_rgba(140,30,0,0.3)] transition-colors hover:bg-acdeep"
        >
          Launch app
        </a>
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="grid size-12 shrink-0 place-items-center rounded-full text-ink hover:bg-wash2 md:hidden"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.25, ease: EASE }}
            className="pointer-events-auto mx-auto mt-2 max-w-[780px] origin-top rounded-[24px] border border-line bg-bg/95 p-2 shadow-[0_20px_50px_-20px_rgba(17,17,20,0.35)] backdrop-blur-xl md:hidden"
          >
            {LINKS.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  {...external(l.href)}
                  onClick={() => setOpen(false)}
                  className="block rounded-[16px] px-4 py-3 text-[16px] font-medium text-ink hover:bg-wash"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  );
}
