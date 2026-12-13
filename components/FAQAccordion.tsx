"use client";

import { useState } from "react";

type FAQItem = {
  question: string;
  answer: string;
};

export default function FAQAccordion({ items }: { items: FAQItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="space-y-3">
      {items.map((faq, index) => {
        const isOpen = openIndex === index;
        return (
          <div
            key={index}
            className="bg-white rounded-lg border border-solid border-accent overflow-hidden motion-safe:transition-all motion-safe:duration-200"
          >
            <button
              onClick={() => setOpenIndex(isOpen ? null : index)}
              className="w-full flex items-center justify-between px-6 py-4 text-left text-[#0f172a] font-medium hover:bg-accent/50 transition-colors focus:outline-none"
              aria-expanded={isOpen}
              aria-controls={`faq-${index}`}
            >
              {faq.question}
              <svg
                className={`w-5 h-5 text-accent transition-transform duration-200 ease-out ${isOpen ? "rotate-180" : ""}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>
            {isOpen && (
              <div
                id={`faq-${index}`}
                className="px-6 pb-4 text-[#0f172a]/90 border-t border-solid border-accent/50 motion-safe:transition-opacity motion-safe:duration-200 motion-safe:ease-out opacity-100 mt-0"
              >
                <p>{faq.answer}</p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
