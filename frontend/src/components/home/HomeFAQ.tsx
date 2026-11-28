import { Reveal } from "@/components/motion/Reveal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQS = [
  {
    question: "Is there really zero brokerage?",
    answer:
      "Yes. Every listing comes directly from the property owner, and inquiries go straight to them - there's no broker in the loop and no commission charged.",
  },
  {
    question: "How do I contact an owner about a property?",
    answer:
      "Open any listing and use the inquiry form on the property page. You'll need to be logged in - this keeps conversations tied to a real account and stops anonymous spam.",
  },
  {
    question: "Can I schedule a visit before making a decision?",
    answer:
      "Yes - use \"Request a visit\" on a property's page to propose a date and time. This is sent to the owner as a tagged inquiry (there's no separate visit-scheduling system yet), so it's still subject to the normal one-inquiry-per-property rule.",
  },
  {
    question: "Is my saved/wishlist list shared across my devices?",
    answer:
      "Not yet - saved properties are stored only in this browser (localStorage), so they won't follow you to another device or browser until an account-level saved-properties feature ships.",
  },
  {
    question: "How is ownership verified when I edit or delete a listing?",
    answer:
      "Every edit or delete request is checked against the real owner on the backend - the UI never decides this on its own, so it can't be bypassed from the browser.",
  },
];

export function HomeFAQ() {
  return (
    <Reveal>
      <div className="mx-auto flex max-w-3xl flex-col gap-8">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-foreground sm:text-3xl">Frequently asked questions</h2>
        </div>
        <Accordion className="flex flex-col gap-2">
          {FAQS.map((faq, i) => (
            <AccordionItem
              key={faq.question}
              value={`faq-${i}`}
              className="rounded-xl border border-border bg-card px-4"
            >
              <AccordionTrigger className="text-left font-medium text-foreground">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-sm text-foreground-muted">{faq.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </Reveal>
  );
}
