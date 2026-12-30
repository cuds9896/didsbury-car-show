"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { announcement, registerHref } from "@/content/site";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 500);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <p className="announcement">{announcement}</p>
      <nav
        aria-label="Main"
        className={`site-nav ${scrolled ? "is-scrolled" : ""}`}
      >
        <div className="wrap">
          <div className="links">
            <Link className="wide-only" href="/#photos">
              Photos
            </Link>
            <Link href="/#visit">Visit</Link>
            <Link href={registerHref}>Exhibit</Link>
          </div>
          <Link className="logo" href="/" aria-label="Didsbury Car Show, home">
            <Image
              src="/badge.svg"
              alt="Didsbury Classic Car Show, established 2010"
              width={182}
              height={122}
              priority
            />
          </Link>
          <div className="links">
            <Link href="/#directions">Directions</Link>
            <Link href="/#faq">FAQ</Link>
            <Link className="wide-only" href="/#charity">
              Charities
            </Link>
          </div>
        </div>
      </nav>
    </>
  );
}
