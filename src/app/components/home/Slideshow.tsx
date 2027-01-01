"use client";
import Image from "next/image";
import {
  CSSProperties,
  KeyboardEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { slideshow } from "@/content/photos";
import Palms from "../Palms";
import { useMagnet } from "./useMagnet";

const count = slideshow.length;
const WHEEL_RADIUS = 0.082; // as a share of the car's width

// A native scroller with a car below it that drives to the current photo's stop.
export default function Slideshow() {
  const [current, setCurrent] = useState(0);
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const road = useRef<HTMLDivElement>(null);
  const stops = useRef<HTMLDivElement>(null);
  const car = useRef<SVGSVGElement>(null);

  useMagnet(section);

  // How far the track scrolls from one photo to the next
  const step = () => {
    const { scrollWidth, clientWidth } = track.current!;
    return (scrollWidth - clientWidth) / (count - 1);
  };

  const goTo = useCallback((index: number) => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.current?.scrollTo({
      left: ((index + count) % count) * step(),
      behavior: reduced ? "auto" : "smooth",
    });
  }, []);

  useEffect(() => {
    const el = track.current!;
    const carEl = car.current!;
    const wheels = carEl.querySelectorAll(".wheel");
    let last = 0;
    let distance = 0;

    const update = () => {
      const position = Math.max(
        0,
        Math.min(count - 1, el.scrollLeft / step()),
      );
      const moved = position - last;
      last = position;

      const width = carEl.clientWidth;
      const start = Math.max(0, stops.current!.offsetLeft - width / 2);
      const end = road.current!.clientWidth - width - start;
      const perPhoto = (end - start) / (count - 1);
      distance += Math.abs(moved) * perPhoto;

      // The Cobra is drawn facing left, so it is flipped to drive right.
      const facing = moved < 0 ? 1 : -1;
      carEl.style.transform = `translateX(${start + position * perPhoto}px) scaleX(${facing})`;
      const angle = (-distance / (width * WHEEL_RADIUS)) * (180 / Math.PI);
      wheels.forEach((w) => w.setAttribute("transform", `rotate(${angle})`));

      // The sun sets, and the sky deepens, as you reach the last photo.
      section.current!.style.setProperty("--p", `${position / (count - 1)}`);
      setCurrent(Math.round(position));
    };

    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const onKeyDown = (e: KeyboardEvent) => {
    const by = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (!by) return;
    e.preventDefault();
    goTo(current + by);
  };

  return (
    <section
      className="photos"
      id="photos"
      aria-label="Photos from the show"
      ref={section}
    >
      <div className="wrap photos-head">
        <h2 className="heading">From classic cars to modern marvels</h2>
        <div className="arrows">
          <button
            type="button"
            aria-label="Previous photo"
            onClick={() => goTo(current - 1)}
          >
            <svg viewBox="0 0 24 24">
              <path d="M15 4l-8 8 8 8" />
            </svg>
          </button>
          <button
            type="button"
            aria-label="Next photo"
            onClick={() => goTo(current + 1)}
          >
            <svg viewBox="0 0 24 24">
              <path d="M9 4l8 8-8 8" />
            </svg>
          </button>
        </div>
      </div>

      <div
        className="track"
        ref={track}
        tabIndex={0}
        role="group"
        aria-label="Photo slideshow"
        onKeyDown={onKeyDown}
      >
        {slideshow.map(({ src, alt }, i) => (
          <Image
            key={src.src}
            src={src}
            alt={alt}
            sizes="(max-width: 820px) 100vw, 1080px"
            style={{ "--at": i / (count - 1) } as CSSProperties}
          />
        ))}
      </div>

      <div className="coast">
        <div className="sunset" />
        <div className="water" />
        <Palms
          className="trees left"
          viewBox="0 0 330 420"
          trees={[
            { palm: 1, transform: "translate(110 424) scale(.82)" },
            { palm: 3, transform: "translate(235 424) scale(.72)" },
          ]}
        />
        <Palms
          className="trees right"
          viewBox="0 0 330 420"
          trees={[
            { palm: 2, transform: "translate(215 424) scale(.9)" },
            { palm: 3, transform: "translate(95 424) scale(.74)" },
          ]}
        />
        <div className="road">
          <div className="wrap" ref={road}>
            <svg
              className="car"
              ref={car}
              viewBox="-20 12 1010 372"
              aria-hidden="true"
            >
              <use href="/cobra.svg#body" />
              {[210, 792].map((x) => (
                <g key={x} transform={`translate(${x} 279)`}>
                  <g className="wheel">
                    <use href="/cobra.svg#wheel" />
                  </g>
                </g>
              ))}
            </svg>
            <div className="stops" ref={stops}>
              {slideshow.map(({ src }, i) => (
                <button
                  key={src.src}
                  type="button"
                  style={{ left: `${(i / (count - 1)) * 100}%` }}
                  aria-label={`Photo ${i + 1} of ${count}`}
                  aria-current={i === current ? "true" : undefined}
                  onClick={() => goTo(i)}
                >
                  {i + 1}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
