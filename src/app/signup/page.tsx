import type { Metadata } from "next";
import RegistrationClosed from "../components/RegistrationClosed";
import SignupForm from "./SignupForm";
import { registrationOpen } from "@/content/site";

export const metadata: Metadata = {
  title: "Register your car | Didsbury Car Show",
};

export default function SignupPage() {
  return (
    <div className="page red">
      <section className="signup wrap">
        <h1 className="heading">Register your car</h1>
        {registrationOpen ? <SignupForm /> : <RegistrationClosed />}
      </section>
    </div>
  );
}
