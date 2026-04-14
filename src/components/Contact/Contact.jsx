import React from "react";
import { profileData } from "../../data/data";
import ContactHeader from "./ContactHeader";
import ContactForm from "./ContactForm";
import ContactInfo from "./ContactInfo";

export default function Contact() {
  return (
    <section
      id="contact"
      className="bg-[#f3e8d2] text-[#083344] py-20 md:py-28"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <ContactHeader />
        <ContactForm />
        <ContactInfo email={profileData.email} />
      </div>
    </section>
  );
}
