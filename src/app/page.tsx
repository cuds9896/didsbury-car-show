"use client";
import React, { useEffect } from "react";
import Link from "next/link";
import EmblaCarousel from "./components/carousel/EmblaCarousel";
import Image from "next/image";

const Home = () => {
  const [urls, setUrls] = React.useState<string[]>([]);
  const [initialAnimate, setInitialAnimate] = React.useState(true);
  useEffect(() => {
    fetch("/api/images/")
      .then((res) => res.json())
      .then((data) => {
        setUrls(data.urls);
      });
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setInitialAnimate(false);
    }, 2400);
  }, []);

  return (
    <div className="flex flex-col items-center justify-start min-h-full w-full max-w-3xl pt-8 m-auto mb-8 text-center">
      <div className="mx-2 overflow-x-hidden">
        <Link href="/signup">
          <button
            className={`bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition-colors duration-300 ${initialAnimate ? "animate-bounce" : ""} mt-4`}
          >
            To register, click here
          </button>
        </Link>
        <div className="flex md:flex-row flex-col mt-8 gap-2 max-w-full">
          <div className="flex rounded-lg bg-neutral-200 py-4 items-center justify-center md:flex-1/2 min-w-0">
            <EmblaCarousel options={{ loop: true }} urls={urls} />
          </div>
          <p className="rounded-lg bg-neutral-200 text-justify p-4 md:flex-1/2 min-w-0">
            {`Welcome to Didsbury car show! Join us for an exciting event
            showcasing a diverse range of vehicles, from classic cars to modern
            marvels. Whether you're a car enthusiast or just looking for a fun
            day out, there's something for everyone. Don't miss out on the
            chance to enjoy a day filled with excitement. We look forward to seeing you there!`}
          </p>
        </div>
        <div className="flex mt-2 rounded-lg bg-neutral-200 flex-row max-w-full gap-2 p-4 min-w-0">
          <div className="flex flex-col gap-4 justify-center mb-4">
            <Image
              src={"/NWAA_logo.png"}
              alt={"North West Air Ambulance logo"}
              width={551}
              height={453}
            ></Image>
            <Image
              src={"/GMBB_logo.png"}
              alt={"Greater Manchester Blood Bikes logo"}
              width={160}
              height={187}
            ></Image>
          </div>
          <p className="text-justify m-auto">
            {`Proudly supporting North West Air Ambulance and Manchester Blood
            Bikes. Our car show brings the community together to celebrate great
            cars while making a real difference. Every visit helps fund
            life-saving emergency transport and vital medical deliveries across
            our region. Join us and support the heroes who are there when it
            matters most.`}
          </p>
        </div>
        <div className="mt-2 p-2 rounded-lg bg-neutral-200 full text-center m-auto min-w-0">
          <h2 className="text-2xl font-bold mb-4">Event Details</h2>
          <p>Date: July 12, 2026</p>
          <p>Time: 10:00 AM - 4:00 PM</p>
          <p>Location: Didsbury Park, Manchester</p>
        </div>
        <div className="mt-2 p-2 rounded-lg bg-neutral-200 w-full text-center m-auto min-w-0">
          <h2 className="text-2xl font-bold mb-4">Contact Information</h2>
          <p>
            For enquiries, please contact us at{" "}
            <a
              href="mailto:didsburycarshow@yahoo.co.uk"
              className="text-blue-600 underline"
            >
              didsburycarshowuk@gmail.com
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Home;
