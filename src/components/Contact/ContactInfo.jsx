import React from "react";

export default function ContactInfo({ email }) {
  return (
    <div className="mt-10 md:mt-14 text-center">
      <p className="mb-4 md:mb-5 text-[11px] sm:text-sm font-bold uppercase tracking-[0.2em] opacity-50">
        Connect with me direct
      </p>

      <a
        href={`mailto:${email}`}
        className="break-all text-lg sm:text-xl md:text-2xl font-bold underline decoration-2 underline-offset-8 transition-colors hover:text-[#083344]/60"
      >
        {email}
      </a>
    </div>
  );
}
