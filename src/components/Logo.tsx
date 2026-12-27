"use client";

import Image from "next/image";
import Link from "next/link";
import logo from "@/assets/Logo Full.png";
import wordmark from "@/assets/Logo Wordmark.png";

// Client component so the two logo images are built where they render (avoids a React dev key warning on server-passed siblings).
export default function Logo() {
  return (
    <Link href="/" className="logo" aria-label="SHEPHALEE home">
      <Image src={wordmark} alt="SHEPHALEE" priority sizes="(min-width: 1024px) 180px, 136px" className="logo-wordmark" />
      <Image src={logo} alt="SHEPHALEE" priority sizes="(min-width: 1024px) 200px, 144px" className="logo-full" />
    </Link>
  );
}
