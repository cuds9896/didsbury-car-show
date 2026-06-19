"use client";

import React, { useId, useState } from "react";

type FAQAccordionProps = {
  question: string;
  answer: string | string[];
};

export default function FAQAccordion({ question, answer }: FAQAccordionProps) {
  const [open, setOpen] = useState(false);
  const id = useId();

  return (
    <div className="border border-slate-200 rounded-lg overflow-hidden shadow-sm bg-white hover:bg-slate-50 focus:ring-2 focus:ring-sky-500">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls={`${id}-content`}
        className="w-full flex items-center justify-between gap-4 px-5 py-4"
      >
        <span className="text-left font-semibold text-lg text-slate-900">
          {question}
        </span>
        <span className="text-slate-500 text-2xl leading-none">
          {open ? "−" : "+"}
        </span>
      </button>

      <div
        id={`${id}-content`}
        role="region"
        className={`px-5 pb-5  text-slate-700 transition-all duration-200 ${open ? "" : "hidden"}`}
      >
        {Array.isArray(answer) ? (
          answer.map((item, index) => <p key={index}>{item}</p>)
        ) : (
          <p>{answer}</p>
        )}
      </div>
    </div>
  );
}
