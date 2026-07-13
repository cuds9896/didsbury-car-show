"use client";
import React, { useState } from "react";
import supabase from "../../../supabase-client";
import { ToastContainer, toast } from "react-toastify";
import emailjs from "@emailjs/browser";

interface formType {
  firstName: string;
  surname: string;
  email: string;
  carMakeModel: string;
  club?: string;
  notes?: string;
  subject?: string;
}

const SignUpForm = () => {
  /*   const [formSubmitted, setFormSubmitted] = useState(false);
  const sendForm = async (formData: formType) => {
    try {
      await supabase
        .from("Signups")
        .insert([
          {
            first_name: formData.firstName,
            surname: formData.surname,
            email: formData.email,
            car_model: formData.carMakeModel,
            club: formData.club,
            notes: formData.notes,
          },
        ])
        .then((response) => {
          if (response?.status) {
            console.log(response);
            if (response.status === 409) {
              toast.error("This email address is already registered.");
              return;
            }
          }
          if (response.error) {
            toast.error(
              "There was an error submitting the form. Please try again.",
            );
            return;
          }
          setFormSubmitted(true);
          toast.success("Registered successfully!");
          sendEmailConfirmation(formData);
        });
    } catch (error) {
      toast.error("There was an error submitting the form. Please try again.");
      console.error("Error submitting form:", error);
      return;
    }
  };

  const sendEmailConfirmation = async (formData: formType) => {
    emailjs
      .send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        {
          name: formData.firstName,
          email: formData.email,
        },
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!,
      )
      .then(
        (result) => {
          console.log("Email successfully sent!", result.status, result.text);
        },
        (error) => {
          console.error(error);
        },
      );
  }; */

  /* const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget as HTMLFormElement);
    if (formData.get("subject") !== "") {
      toast.success("Registered successfully!");
      setFormSubmitted(true);
      return;
    }

    const formattedForm = Object.fromEntries([...formData]);

    sendForm(formattedForm as unknown as formType);
  }; */

  return (
    <div className="flex flex-col items-center min-h-screen py-12 bg-neutral-300">
      <span className="text-3xl font-bold text-gray-800">
        Thanks for coming! Stay tuned for updates for next year!
      </span>
      {/* 
      {!formSubmitted && (
        <div className="w-full max-w-3xl px-4">
          <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">
            Sign Up
          </h1>
          <span className="block mb-8 text-gray-700 text-center text-balance">
            If you would like to show your car, please enter your details into
            the form below. If you are part of a club stand, please include your
            club name in the relevant field and add the number of cars in the
            notes section.
          </span>

          <form
            onSubmit={handleSubmit}
            className="mx-auto bg-neutral-200 p-8 rounded-xl shadow-lg"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="firstName"
                  className="block text-sm font-medium text-gray-700"
                >
                  First Name*
                </label>
                <input
                  type="text"
                  id="firstName"
                  name="firstName"
                  required
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-400"
                />
              </div>

              <div>
                <label
                  htmlFor="surname"
                  className="block text-sm font-medium text-gray-700"
                >
                  Surname*
                </label>
                <input
                  type="surname"
                  id="surname"
                  name="surname"
                  required
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-400"
                />
              </div>
            </div>

            <div className="mt-4">
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700"
              >
                Email Address*
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-400"
              />
            </div>

            <div className="mt-4">
              <label
                htmlFor="carMakeModel"
                className="block text-sm font-medium text-gray-700"
              >
                Car Make &amp; Model*
              </label>
              <input
                type="text"
                id="carMakeModel"
                name="carMakeModel"
                required
                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-400"
              />
            </div>

            <div className="mt-4">
              <label
                htmlFor="club"
                className="block text-sm font-medium text-gray-700"
              >
                Club (if applicable)
              </label>
              <input
                type="text"
                id="club"
                name="club"
                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-400"
              />
            </div>

            <div className="mt-4">
              <label
                htmlFor="notes"
                className="block text-sm font-medium text-gray-700"
              >
                Additional Notes / Requests
              </label>
              <textarea
                id="notes"
                name="notes"
                rows={4}
                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-400 resize-y"
              />
            </div>

            <div className="absolute -z-10 mt-4 z">
              <label
                htmlFor="subject"
                className="block text-sm font-medium text-gray-700"
              >
                Subject
              </label>
              <textarea
                id="subject"
                name="subject"
                rows={4}
                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-400 resize-y"
              />
            </div>

            <button
              type="submit"
              className="mt-6 w-full inline-flex justify-center items-center gap-2 bg-amber-400 hover:bg-amber-500 text-white font-semibold py-3 rounded-lg shadow"
            >
              Submit
            </button>
          </form>
        </div>
      )}
      {formSubmitted && (
        <div className="w-full max-w-3xl px-4 text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Thank you for registering!
          </h2>
        </div>
      )} */}
      <ToastContainer position="bottom-right" />
    </div>
  );
};

export default SignUpForm;
