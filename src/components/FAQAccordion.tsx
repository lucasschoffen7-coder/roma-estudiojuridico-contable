import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";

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
            className={`bg-card border border-border rounded-lg px-6 py-5 cursor-pointer transition-all duration-300 hover:border-primary/40 ${
              isActive ? "shadow-soft border-primary/40" : ""
            }`}
          >
            <Button variant="ghost" aria-expanded={isActive} aria-controls={`faq-answer-${i}`} onClick={() => setActiveIndex(isActive ? null : i)} className="h-auto w-full items-start justify-between gap-4 whitespace-normal p-0 text-left hover:bg-transparent">
              <span className="text-foreground font-medium text-[16px] md:text-[17px] leading-snug">
                {item.question}
              </span>
              <span className="shrink-0 mt-0.5 text-primary">
                {isActive ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
              </span>
            </Button>
            <AnimatePresence initial={false}>
              {isActive && (
                <motion.div
                  key="content"
                  id={`faq-answer-${i}`}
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
