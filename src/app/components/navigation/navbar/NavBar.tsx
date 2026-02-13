"use client";
import React from "react";
import { Rotate as Hamburger } from "hamburger-react";
import Image from "next/image";
import { setBurgerMenu } from "@/store/UI";
import { useDispatch, useSelector } from "react-redux";
import Link from "next/link";
import { UIStore } from "@/types/store/UIStore";
import { StoreInterfaces } from "@/types/store/StoreInterfaces";

const Navbar = () => {
  const dispatch = useDispatch();
  const handleBreadcrumbToggle = (toggled: boolean) => {
    dispatch(setBurgerMenu(toggled));
  };
  const showBurgerMenu: UIStore["showBurgerMenu"] = useSelector(
    (state: StoreInterfaces) => state.ui.showBurgerMenu,
  );
  return (
    <>
      <div className="w-full h-20 bg-neutral-300 fixed top-0 z-20 max-w-full">
        <div className="container max-w-3xl mx-auto px-4 h-full">
          <div className="flex justify-between items-center h-full">
            <Link
              href="/"
              className="text-white text-2xl font-bold"
              onClick={() => {
                handleBreadcrumbToggle(false);
              }}
            >
              <Image
                className="dark:invert"
                src="/logo.png"
                alt="Didsbury car show logo"
                width={80}
                height={80}
              />
            </Link>
            <div className="font-inlander-smooth hidden text-2xl sm:block font-bold ">
              Didsbury Car Show
            </div>

            <Hamburger
              toggled={showBurgerMenu}
              onToggle={handleBreadcrumbToggle}
            />
          </div>
        </div>
        <div className="w-full">
          <div className="flex-1 h-2 bg-amber-400 border-b-neutral-50W"></div>
          <div className="flex-1 h-2 bg-orange-400 border-b-neutral-50"></div>
          <div className="flex-1 h-2 bg-red-600 border-b-neutral-50"></div>
          <div className="flex-1 h-2 bg-amber-950 border-b-neutral-50"></div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
