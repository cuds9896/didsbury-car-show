// Show details and wording used across the site. Change them here and every page follows.

export const show = {
  // Saved with every signup, so people can register again each year
  year: 2027,
  date: "11 July 2027",
  time: "10am to 4pm",
  location: "Didsbury Park, Manchester",
  email: "didsburycarshowuk@gmail.com",
};

export const announcement =
  "The show is back on Sunday 11 July 2027. Free admission.";

// Set NEXT_PUBLIC_REGISTRATION_OPEN=true (locally or in Vercel, then redeploy)
// to show the sign up form and point every register link at /signup.
export const registrationOpen =
  process.env.NEXT_PUBLIC_REGISTRATION_OPEN === "true";

export const registerHref = registrationOpen ? "/signup" : "/#register";

export type Faq = { question: string; answer: string };

export const faqs = {
  register: {
    question: "How do I register my car for the show?",
    answer:
      "You can register by filling out the signup form with your vehicle details and contact information. We'll send a confirmation email once your entry is received.",
  },
  time: {
    question: "What time does the event start?",
    answer: "The show opens for spectators at 10:00 AM and runs until 4:00 PM.",
  },
  club: {
    question: "How do I sign up as a club?",
    answer:
      "If you would like your cars parked together, one organiser should register the whole club, giving the club name and the number of cars. If your cars don't need to be together, each car can be registered separately. Please ensure you provide the club name. Please try to arrive as a group as we cannot reserve spaces on the day.",
  },
  arrive: {
    question: "What time should I arrive to display my car?",
    answer:
      "Gates are open at 8am for exhibitors. We aim to have everyone in place by 10am, so please arrive earlier than this to allow time for parking up.",
  },
  fee: {
    question: "Is there an entry fee for attendees?",
    answer:
      "General admission is completely free for attendees. We encourage you to make a donation to the North West Air Ambulance and Greater Manchester Blood Bikes who will have collection buckets, so make sure to bring some cash!",
  },
  vendor: {
    question: "Can I apply to be a vendor at the event?",
    answer:
      "We are not currently accepting vendor applications, but please check back here in the future for updates on vendor opportunities.",
  },
  day: {
    question: "Can I turn up on the day to display my car?",
    answer: "All cars must be registered to display.",
  },
} satisfies Record<string, Faq>;
