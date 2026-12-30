"use client";
import { FormEvent, ReactNode, useState } from "react";
import emailjs from "@emailjs/browser";
import { ToastContainer, toast } from "react-toastify";
import { show } from "@/content/site";
import supabase from "../../../supabase-client";

// Saved in the registration_type column.
type RegistrationType =
  | "individual"
  | "club_member" // in a club, but parking separately
  | "club_group"; // one organiser registering the whole club

const REGISTRATION_OPTIONS: { value: RegistrationType; label: string }[] = [
  { value: "individual", label: "As an individual" },
  {
    value: "club_member",
    label: "I'm in a club, but my car doesn't need to be parked with them",
  },
  {
    value: "club_group",
    label: "As a club, with our cars parked together",
  },
];

const ORGANISER_OPTIONS: { value: "yes" | "no"; label: string }[] = [
  { value: "yes", label: "Yes" },
  { value: "no", label: "No" },
];

// Keep in step with the car_count rule in supabase/create-signups.sql
const MIN_CLUB_CARS = 2;
const MAX_CLUB_CARS = 50;

const sendEmailConfirmation = async (name: string, email: string) => {
  try {
    await emailjs.send(
      process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
      process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
      { name, email },
      process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!,
    );
  } catch (error) {
    console.error("Error sending confirmation email:", error);
  }
};

function ChequeredFlag() {
  return (
    <svg viewBox="0 0 34 34" aria-hidden="true">
      <path d="M5 3v29" stroke="var(--brown)" strokeWidth="3" strokeLinecap="round" />
      <path d="M6 4h26v18H6z" fill="#fffaf0" />
      <path
        d="M6 4h6.5v6H6zM19 4h6.5v6H19zM12.5 10H19v6h-6.5zM25.5 10H32v6h-6.5zM6 16h6.5v6H6zM19 16h6.5v6H19z"
        fill="var(--brown)"
      />
      <path d="M6 4h26v18H6z" fill="none" stroke="var(--brown)" strokeWidth="2" />
    </svg>
  );
}

type QuestionProps<T extends string> = {
  name: string;
  question: ReactNode;
  options: { value: T; label: string }[];
  value: T | null;
  onChange: (value: T) => void;
  short?: boolean;
};

function Question<T extends string>({
  name,
  question,
  options,
  value,
  onChange,
  short,
}: QuestionProps<T>) {
  return (
    <fieldset className="question">
      <legend>{question}</legend>
      <div className={`options ${short ? "short" : ""}`}>
        {options.map((option) => (
          <label key={option.value}>
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={value === option.value}
              onChange={() => onChange(option.value)}
            />
            {option.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export default function SignupForm() {
  const [type, setType] = useState<RegistrationType | null>(null);
  const [organiser, setOrganiser] = useState<"yes" | "no" | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  const isGroup = type === "club_group";
  const showForm = type !== null && (!isGroup || organiser === "yes");

  const register = async (data: FormData) => {
    const text = (field: string) => String(data.get(field) ?? "").trim();
    const firstName = text("firstName");
    const email = text("email").toLowerCase();

    const { error, status } = await supabase.from("Signups").insert([
      {
        first_name: firstName,
        surname: text("surname"),
        email,
        car_model: isGroup ? null : text("carMakeModel"),
        club: type === "individual" ? null : text("club"),
        notes: text("notes"),
        registration_type: type,
        car_count: isGroup ? Number(text("carCount")) : 1,
        show_year: show.year,
      },
    ]);
    if (status === 409) {
      toast.error("This email address is already registered.");
      return;
    }
    if (error) {
      console.error("Error submitting form:", error);
      toast.error("There was an error submitting the form. Please try again.");
      return;
    }
    setSubmitted(true);
    toast.success("Registered successfully!");
    sendEmailConfirmation(firstName, email);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);

    // "subject" is hidden from people, so only bots fill it in.
    if (data.get("subject") !== "") {
      toast.success("Registered successfully!");
      setSubmitted(true);
      return;
    }

    setSending(true);
    try {
      await register(data);
    } catch (error) {
      console.error("Error submitting form:", error);
      toast.error("There was an error submitting the form. Please try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      {submitted ? (
        <p className="closed" role="status">
          Thank you for registering!
        </p>
      ) : (
        <>
          <p>
            If you would like to show your car, please answer the question below
            and we&apos;ll show you the right form.
          </p>
          <div className="signup-card">
            <Question
              name="registrationType"
              question="How are you registering?"
              options={REGISTRATION_OPTIONS}
              value={type}
              onChange={setType}
            />

            {isGroup && (
              <Question
                name="organiser"
                question="Are you organising your club's attendance?"
                options={ORGANISER_OPTIONS}
                value={organiser}
                onChange={setOrganiser}
                short
              />
            )}

            <div
              className="ask-organiser"
              role="status"
              hidden={!isGroup || organiser !== "no"}
            >
              {isGroup && organiser === "no" && (
                <>
                  <p>
                    Your club&apos;s organiser needs to register everyone
                    together, so please check with them.
                  </p>
                  <button
                    className="button"
                    type="button"
                    onClick={() => {
                      setType("club_member");
                      setOrganiser(null);
                    }}
                  >
                    Register my own car separately
                  </button>
                </>
              )}
            </div>

            {showForm && (
              <form className="signup-form" onSubmit={handleSubmit}>
                <label>
                  First Name*
                  <input name="firstName" autoComplete="given-name" required />
                </label>
                <label>
                  Surname*
                  <input name="surname" autoComplete="family-name" required />
                </label>
                <label className="full">
                  Email Address*
                  <input
                    type="email"
                    name="email"
                    autoComplete="email"
                    required
                  />
                </label>
                {type !== "individual" && (
                  <label className="full">
                    Club Name*
                    <input name="club" required />
                  </label>
                )}
                {isGroup ? (
                  <label className="full">
                    Number of Cars*
                    <input
                      type="number"
                      name="carCount"
                      inputMode="numeric"
                      min={MIN_CLUB_CARS}
                      max={MAX_CLUB_CARS}
                      step={1}
                      required
                    />
                    <small>
                      Include your own car. You can list the cars in the notes
                      below if you know them.
                    </small>
                  </label>
                ) : (
                  <label className="full">
                    Car Make &amp; Model*
                    <input name="carMakeModel" required />
                  </label>
                )}
                <label className="full">
                  Additional Notes / Requests
                  <textarea name="notes" rows={4} />
                </label>
                <label className="trap" aria-hidden="true">
                  Subject
                  <textarea name="subject" tabIndex={-1} autoComplete="off" />
                </label>
                <button
                  className="button full"
                  type="submit"
                  disabled={sending}
                >
                  Submit
                </button>
              </form>
            )}
          </div>
        </>
      )}
      <ToastContainer
        className="site-toasts"
        position="bottom-right"
        icon={({ type }) =>
          type === "success" ? <ChequeredFlag /> : <span aria-hidden="true">!</span>
        }
      />
    </>
  );
}
