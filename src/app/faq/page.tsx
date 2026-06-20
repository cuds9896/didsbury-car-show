"use client";
import React from "react";
import FAQAccordion from "../components/faqaccordion/faqAccordion";

const faqs = [
  {
    question: "How do I register my car for the show?",
    answer:
      "You can register by filling out the signup form with your vehicle details and contact information. We'll send a confirmation email once your entry is received.",
  },
  {
    question: "What time does the event start?",
    answer: "The show opens for spectators at 10:00 AM and runs until 4:00 PM.",
  },
  {
    question: "How do I sign up as a club?",
    answer: [
      "Clubs can either register as one sign up, with number of cars written in the notes section, or each car can be registered individually. If registering individually, please ensure you provide the club name.",
      "Please try to arrive as a group as we cannot reserve spaces on the day.",
    ],
  },
  {
    question: "What time should I arrive to display my car?",
    answer:
      "Gates are open at 8am for exhibitors, we aim to have eveyone in place by 10am so please arrive earlier than this to allow time for parking up.",
  },
  {
    question: "Is there an entry fee for attendees?",
    answer:
      "General admission is completely free for attendees. We encourage you to make a donation to the North West Air Ambulance and Greater Manchester Blood Bikes who will have collection buckets, so make sure to bring some cash!",
  },
  {
    question: "Can I apply to be a vendor at the event?",
    answer:
      "We are not currently accepting vendor applications, but please check back here in the future for updates on vendor opportunities.",
  },
  {
    question: "Can i turn up on the day to display my car?",
    answer:
      "Yes, but we cannot guarantee a space will be available, so please try to register in advance.",
  },
];

export default function faq() {
  return (
    <div className="max-w-3xl m-auto p-8 space-y-6">
      <h1 className="text-4xl font-bold mb-6">Frequently Asked Questions</h1>
      <div className="space-y-4">
        {faqs.map((item) => (
          <FAQAccordion
            key={item.question}
            question={item.question}
            answer={item.answer}
          />
        ))}
      </div>
    </div>
  );
}
