"use client";
import { setBurgerMenu } from "@/store/UI";
import React from "react";
import { useDispatch } from "react-redux";

export default function Overlay() {
  const dispatch = useDispatch();
  return (
    <div
      className="fixed top-0 left-0 w-full h-full bg-black opacity-50 z-5"
      onClick={() => dispatch(setBurgerMenu(false))}
    ></div>
  );
}
