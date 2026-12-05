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
            className={`bg-card border border-border rounded-[16px] px-6 py-5 cursor-pointer transition-all duration-300 hover:border-primary/40 ${
              isActive ? "shadow-lg shadow-foreground/10 border-primary/40" : ""
            }`}
            onClick={() => setActiveIndex(isActive ? null : i)}
          >
            <div className="flex items-start justify-between gap-4">
              <h3 className="text-foreground font-medium text-[16px] md:text-[17px] leading-snug">
                {item.question}
              </h3>
              <span className="shrink-0 mt-0.5 text-primary">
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
                  <p className="text-muted-foreground text-[15px] leading-[1.7] mt-3">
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
