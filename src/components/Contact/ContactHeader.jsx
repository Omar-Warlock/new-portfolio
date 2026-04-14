import React from "react";
import { motion } from "motion/react";
import { profileData } from "../../data/data";

export default function Contact() {
  return (
    <section id="contact" className="bg-[#f3e8d2] text-[#083344] py-32">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16 space-y-6">
          <h2 className="text-6xl font-black uppercase tracking-tighter">
            Get in touch
          </h2>
          <p className="text-xl opacity-70 max-w-2xl mx-auto">
            Available for select freelance opportunities and full-stack
            collaborations. Let's build something exceptional.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white p-12 rounded-[2.5rem] shadow-2xl shadow-[#083344]/5"
        >
          <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest ml-4">
                  Full Name
                </label>
                <input
                  type="text"
                  className="w-full bg-[#f3e8d2]/20 border-0 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-[#083344]/20 transition-all placeholder:text-[#083344]/30"
                  placeholder="John Doe"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest ml-4">
                  Email Address
                </label>
                <input
                  type="email"
                  className="w-full bg-[#f3e8d2]/20 border-0 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-[#083344]/20 transition-all placeholder:text-[#083344]/30"
                  placeholder="john@example.com"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest ml-4">
                Message
              </label>
              <textarea
                className="w-full bg-[#f3e8d2]/20 border-0 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-[#083344]/20 transition-all min-h-[150px] placeholder:text-[#083344]/30"
                placeholder="What's on your mind?"
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full bg-[#083344] text-[#f3e8d2] py-5 rounded-2xl font-black uppercase tracking-[0.2em] hover:bg-[#083344]/90 hover:shadow-xl transition-all active:scale-95"
            >
              Send Message
            </button>
          </form>
        </motion.div>

        <div className="mt-16 text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] opacity-50 mb-6">
            Connect with me direct
          </p>
          <a
            href={`mailto:${profileData.email}`}
            className="text-2xl font-bold underline decoration-2 underline-offset-8 hover:text-[#083344]/60 transition-colors"
          >
            {profileData.email}
          </a>
        </div>
      </div>
    </section>
  );
}
