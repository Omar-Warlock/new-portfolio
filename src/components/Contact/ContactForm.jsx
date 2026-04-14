import React from "react";
import { motion } from "motion/react";

export default function ContactForm() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6 }}
      className="bg-white rounded-[2rem] p-5 sm:p-6 md:p-8 lg:p-10 shadow-2xl shadow-[#083344]/5"
    >
      <form
        className="space-y-6 md:space-y-8"
        onSubmit={(e) => e.preventDefault()}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
          <div className="space-y-2">
            <label className="block text-[10px] font-black uppercase tracking-widest ml-1 sm:ml-2">
              Full Name
            </label>
            <input
              type="text"
              placeholder="John Doe"
              className="w-full rounded-2xl bg-[#f3e8d2]/20 px-4 sm:px-5 py-3 sm:py-4 outline-none transition-all placeholder:text-[#083344]/30 focus:ring-2 focus:ring-[#083344]/20"
            />
          </div>

          <div className="space-y-2">
            <label className="block text-[10px] font-black uppercase tracking-widest ml-1 sm:ml-2">
              Email Address
            </label>
            <input
              type="email"
              placeholder="john@example.com"
              className="w-full rounded-2xl bg-[#f3e8d2]/20 px-4 sm:px-5 py-3 sm:py-4 outline-none transition-all placeholder:text-[#083344]/30 focus:ring-2 focus:ring-[#083344]/20"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="block text-[10px] font-black uppercase tracking-widest ml-1 sm:ml-2">
            Message
          </label>
          <textarea
            placeholder="What's on your mind?"
            className="w-full min-h-[140px] md:min-h-[160px] rounded-2xl bg-[#f3e8d2]/20 px-4 sm:px-5 py-3 sm:py-4 outline-none transition-all placeholder:text-[#083344]/30 focus:ring-2 focus:ring-[#083344]/20 resize-none"
          />
        </div>

        <button
          type="submit"
          className="w-full rounded-2xl bg-[#083344] py-4 text-sm sm:text-base font-black uppercase tracking-[0.16em] text-[#f3e8d2] transition-all hover:bg-[#083344]/90 hover:shadow-xl active:scale-[0.99]"
        >
          Send Message
        </button>
      </form>
    </motion.div>
  );
}
