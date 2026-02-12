"use client";

import store from "@/store";
import { ReactNode } from "react";
import { Provider, useSelector } from "react-redux";
import Navbar from "./components/navigation/navbar/NavBar";
import Sidebar from "./components/navigation/sidebar/SideBar";
import { UIStore } from "@/types/store/UIStore";
import { StoreInterfaces } from "@/types/store/StoreInterfaces";
import Overlay from "./components/navigation/overlay/Overlay";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <Provider store={store}>
      <MainContent>{children}</MainContent>
    </Provider>
  );
  // ...existing code...

  function MainContent({ children }: { children: ReactNode }) {
    const showBurgerMenu: UIStore["showBurgerMenu"] = useSelector(
      (state: StoreInterfaces) => state.ui.showBurgerMenu,
    );
    return (
      <>
        <Navbar />
        <Sidebar
          className={`duration-300 ${
            showBurgerMenu
              ? "translate-x-0"
              : "translate-x-60 lg:translate-x-full"
          }`}
        />
        {showBurgerMenu && <Overlay />}
        <div className="mt-28 w-full">{children}</div>
      </>
    );
  }
}
