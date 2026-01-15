"use client";
import React, { useState } from "react";
import Link from "next/link";

interface SidebarProps {
  className: string;
}

const Sidebar: React.FC<SidebarProps> = ({ className }) => {
  return (
    <div
      className={`fixed w-34 ml-auto right-0 top-20 z-50 flex-row ${className}`}
    >
      <div className="relative h-8 w-8 bg-neutral-300 z-5">
        <svg viewBox="0 0 40 40">
          {" "}
          <path
            d="M 0 0 A 40 40 90 0 1 40 40 L 30 40 A 30 30 90 0 0 0, 10 L 0 0 Z "
            fill="#fbbf24"
          ></path>{" "}
          <path
            d="M 0 10 A 30 30 90 0 1 30 40 L 20 40 A 20 20 90 0 0 0, 20 L 0 0 Z "
            fill="#fb923c"
          ></path>{" "}
          <path
            d="M 0 20 A 20 20 90 0 1 20 40 L 10 40 A 10 10 90 0 0 0, 30 L 0 0 Z "
            fill="#dc2626"
          ></path>{" "}
          <path
            d="M 0 30 A 10 10 90 0 1 10 40 L 0 40 L 0 0 Z "
            fill="#451a03"
          ></path>{" "}
        </svg>
      </div>
      <div className="relative -top-8 bg-amber-950 pb-2 pl-2 mb-4 rounded-bl-[32px]">
        <div className="bg-red-600 pb-2 pl-2 rounded-bl-[24px]">
          <div className="bg-orange-400 pb-2 pl-2 rounded-bl-[16px]">
            <div className="bg-amber-400 pb-2 pl-2 rounded-bl-[8px]">
              <div className="bg-neutral-300 p-4">
                <ul className="flex gap-x-6 text-white flex-col">
                  <li>
                    <Link href="/about">
                      <p className="text-gray-700">About Us</p>
                    </Link>
                  </li>
                  <li>
                    <Link href="/Gallery">
                      <p className="text-gray-700">Gallery</p>
                    </Link>
                  </li>
                  <li>
                    <Link href="/signup">
                      <p className="text-gray-700">Sign Up</p>
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
