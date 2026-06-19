"use client";
import React from "react";
import Link from "next/link";
import { setBurgerMenu } from "@/store/UI";
import { useDispatch } from "react-redux";

interface SidebarProps {
  className: string;
}

export default function Sidebar({ className, ...props }: SidebarProps) {
  const dispatch = useDispatch();
  return (
    <div
      className={`fixed ml-auto right-0 top-20 z-50 flex-row ${className} xl:w-xl`}
      {...props}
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
              <div className="bg-neutral-300 p-2">
                <ul className="flex gap-2 text-white flex-col">
                  <li className="hover:bg-neutral-400 duration-300 p-2 rounded border-1 border-neutral-400 xl:mr-96">
                    <Link
                      href="/directions"
                      onClick={() => dispatch(setBurgerMenu(false))}
                    >
                      <p className="text-gray-700 text-2xl">Directions</p>
                    </Link>
                  </li>
                  <li className="hover:bg-neutral-400 duration-300 p-2 rounded border-1 border-neutral-400 xl:mr-96">
                    <Link
                      href="/signup"
                      onClick={() => dispatch(setBurgerMenu(false))}
                    >
                      <p className="text-gray-700 text-2xl">Sign Up</p>
                    </Link>
                  </li>
                  <li className="hover:bg-neutral-400 duration-300 p-2 rounded border-1 border-neutral-400 xl:mr-96">
                    <Link
                      href="/faq"
                      onClick={() => dispatch(setBurgerMenu(false))}
                    >
                      <p className="text-gray-700 text-2xl">FAQ</p>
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
}
