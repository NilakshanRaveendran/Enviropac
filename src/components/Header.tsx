"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import chevronGreen from "@/assets/chevron-green.svg";
import chevron from "@/assets/chevron.svg";
import close from "@/assets/close.svg";
import menu from "@/assets/menu.svg";
import { homeRanges, rangeHref } from "@/lib/products";
import { site } from "@/lib/site";
import { ArrowLink } from "./ArrowLink";
import styles from "./Header.module.css";
import { Logo } from "./Logo";
import { RangePhoto } from "./RangePhoto";

const nav = [
  { href: "/capabilities", label: "Capabilities" },
  { href: "/sustainability", label: "Sustainability" },
  { href: "/who-we-are", label: "Who we are" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const current = (href: string) => (pathname === href ? ("page" as const) : undefined);

  // A short delay keeps the menu open while the pointer crosses the gap to it.
  const hover = (event: React.PointerEvent, next: boolean, delay: number) => {
    if (event.pointerType !== "mouse") return;
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(next), delay);
  };

  const closeMenu = () => {
    clearTimeout(timer.current);
    setOpen(false);
  };
  const closeDialog = () => dialog.current?.close();

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  // The full nav takes over from 1160px: close it when the window widens.
  useEffect(() => {
    const query = window.matchMedia("(min-width: 1160px)");
    const onChange = () => query.matches && dialog.current?.close();
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  const productsActive = isActive("/products");

  return (
    <header
      className={styles.header}
      onPointerLeave={(event) => hover(event, false, 160)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) closeMenu();
      }}
    >
      <div className={styles.bar}>
        <Link href="/" className={styles.home} aria-label="EnviroPac home" onClick={closeMenu}>
          <Logo />
        </Link>

        <nav className={styles.nav} aria-label="Main">
          <Link
            href="/"
            className={styles.item}
            data-active={pathname === "/" || undefined}
            aria-current={current("/")}
            onPointerEnter={(event) => hover(event, false, 120)}
          >
            Home
          </Link>
          <div
            className={styles.item}
            data-active={productsActive || open || undefined}
            onPointerEnter={(event) => hover(event, true, 80)}
          >
            <Link href="/products" aria-current={current("/products")} onClick={closeMenu}>
              Products
            </Link>
            <button
              ref={toggle}
              type="button"
              className={styles.chevron}
              aria-expanded={open}
              aria-controls="products-menu"
              aria-label="Show product ranges"
              onClick={() => setOpen(!open)}
            >
              <Image src={productsActive || open ? chevronGreen : chevron} alt="" />
            </button>
          </div>
          {nav.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={styles.item}
              data-active={isActive(href) || undefined}
              aria-current={current(href)}
              onPointerEnter={(event) => hover(event, false, 120)}
            >
              {label}
            </Link>
          ))}
        </nav>

        <ArrowLink href="/request-a-sample" size="medium" className={styles.cta} onClick={closeMenu}>
          Request a sample
        </ArrowLink>

        <button
          type="button"
          className={styles.menuButton}
          aria-label="Open menu"
          aria-haspopup="dialog"
          onClick={() => dialog.current?.showModal()}
        >
          <Image src={menu} alt="" loading="eager" />
        </button>
      </div>

      <div
        id="products-menu"
        className={styles.mega}
        data-open={open || undefined}
        onPointerEnter={(event) => hover(event, true, 0)}
      >
        <div className={styles.panel}>
          <ul className={styles.megaGrid}>
            {homeRanges.map((range) => (
              <li key={range.slug}>
                <Link href={rangeHref(range.slug)} className={styles.megaCard} onClick={closeMenu}>
                  <RangePhoto range={range} width={170} className={styles.art} />
                  <span className="light-item">{range.name}</span>
                  {range.items.map((item) => (
                    <span key={item} className="small muted">
                      {item}
                    </span>
                  ))}
                </Link>
              </li>
            ))}
          </ul>
          <hr className="rule" />
          <div className={styles.megaFoot}>
            <p className="small muted">Not sure which one fits? Tell us what you are packing.</p>
            <ArrowLink href="/products" variant="soft" onClick={closeMenu}>
              See all products
            </ArrowLink>
          </div>
        </div>
      </div>

      <dialog ref={dialog} className={`on-dark ${styles.dialog}`} aria-label="Menu" data-lenis-prevent>
        <div className={styles.dialogTop}>
          <Link href="/" aria-label="EnviroPac home" onClick={closeDialog}>
            <Logo white />
          </Link>
          <button type="button" className={styles.menuButton} aria-label="Close menu" onClick={closeDialog}>
            <Image src={close} alt="" />
          </button>
        </div>
        <nav aria-label="Mobile" className={styles.dialogLinks}>
          <Link href="/products" className="h2" aria-current={current("/products")} onClick={closeDialog}>
            Products
          </Link>
          <ul className={styles.sub}>
            {homeRanges.map((range) => (
              <li key={range.slug}>
                <Link href={rangeHref(range.slug)} className="muted" onClick={closeDialog}>
                  {range.name}
                </Link>
              </li>
            ))}
          </ul>
          {nav.map(({ href, label }) => (
            <Link key={href} href={href} className="h2" aria-current={current(href)} onClick={closeDialog}>
              {label}
            </Link>
          ))}
        </nav>
        <div className={styles.dialogActions}>
          <ArrowLink href="/request-a-sample" size="large" onClick={closeDialog} className={styles.dialogCta}>
            Request a sample
          </ArrowLink>
          <p className="h4 lime">{site.phone}</p>
        </div>
      </dialog>
    </header>
  );
}
