import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export interface FAQItem {
  question: string;
  answer: string;
}

export default function FAQAccordion({ items }: { items: FAQItem[] }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {items.map((item, i) => {
        const isActive = activeIndex === i;
        return (
          <div
            key={i}
            className={`bg-white border border-[#E2E8F0] rounded-[16px] px-6 py-5 cursor-pointer transition-all duration-300 hover:border-[#C9A646]/40 ${
              isActive ? "shadow-[0_10px_30px_-15px_rgba(13,27,42,0.2)] border-[#C9A646]/40" : ""
            }`}
            onClick={() => setActiveIndex(isActive ? null : i)}
          >
            <div className="flex items-start justify-between gap-4">
              <h3 className="text-[#0D1B2A] font-medium text-[16px] md:text-[17px] leading-snug">
                {item.question}
              </h3>
              <span className="shrink-0 mt-0.5 text-[#C9A646]">
                {isActive ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
              </span>
            </div>
            <AnimatePresence initial={false}>
              {isActive && (
                <motion.div
                  key="content"
                  initial={{ opacity: 0, height: 0, y: -4 }}
                  animate={{ opacity: 1, height: "auto", y: 0 }}
                  exit={{ opacity: 0, height: 0, y: -4 }}
                  transition={{ duration: 0.28, ease: "easeOut" }}
                  className="overflow-hidden"
                >
                  <p className="text-[#4B5563] text-[15px] leading-[1.7] mt-3">
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
