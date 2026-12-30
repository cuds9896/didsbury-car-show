import type { Metadata } from "next";
import Directions from "../components/Directions";

export const metadata: Metadata = { title: "Directions | Didsbury Car Show" };

export default function DirectionsPage() {
  return (
    <div className="page brown">
      <Directions as="h1" />
    </div>
  );
}
