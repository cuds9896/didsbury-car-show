import type { Metadata } from "next";
import FaqList from "../components/FaqList";
import { faqs } from "@/content/site";

export const metadata: Metadata = {
  title: "Frequently asked questions | Didsbury Car Show",
};

export default function FaqPage() {
  return (
    <div className="page gold">
      <section className="faq">
        <div className="wrap">
          <h1 className="heading">Frequently asked questions</h1>
          <FaqList items={Object.values(faqs)} />
        </div>
      </section>
    </div>
  );
}
