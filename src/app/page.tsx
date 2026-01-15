"use client";
import React, { useEffect } from "react";
import Link from "next/link";
import EmblaCarousel from "./components/carousel/EmblaCarousel";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-start min-h-screen pt-8 bg-neutral-300">
      <h1 className="m-8 text-4xl font-bold">Didsbury car show</h1>
      <Link href="/signup">
        <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          To register, click here
        </button>
      </Link>
      <EmblaCarousel />
      <p className="mt-4 max-w-prose text-center">
        {/* Description of the show - intentionally left blank */}
      </p>
    </div>
  );
}
