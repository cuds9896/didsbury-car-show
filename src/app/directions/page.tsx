"use client";
import React, { useEffect } from "react";
import Image from "next/image";

export default function DirectionsPage() {
  return (
    <div className=" max-w-3xl m-auto p-8">
      <h1 className="text-4xl font-bold mb-8">Directions</h1>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">For Spectators</h2>
        <p className="text-lg">
          If you are coming to the show as a spectator, please come to the park
          on foot. There will be no parking inside the park. If you are planning
          on driving to the show, please be mindful of street parking and make
          sure that you do not block any driveways or other access routes in
          case of an emergency.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">For Exhibitors</h2>
        <p className="text-lg">
          If you have registered to show your car, please use the entrance point
          highlighted below, as all other access routes will be shut.
        </p>
      </section>
      <Image
        src={"/ExhibitorMap.jpg"}
        alt={"Map showing the entrance point for exhibitors"}
        width={800}
        height={600}
        className="mt-4 rounded-lg"
      ></Image>
    </div>
  );
}
