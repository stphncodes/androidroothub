import type { FaqItem } from "@/types";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/motion/reveal";

export function FaqSection({
  items,
  eyebrow = "FAQ",
  title = "Questions, answered honestly",
  description = "The things people ask most before rooting — and the realistic answers.",
}: {
  items: FaqItem[];
  eyebrow?: string;
  title?: string;
  description?: string;
}) {
  return (
    <section className="mx-auto w-full max-w-3xl px-4 py-20">
      <SectionHeading eyebrow={eyebrow} title={title} description={description} />

      <Reveal className="mt-10">
        <Accordion type="single" collapsible className="flex flex-col gap-3">
          {items.map((faq, i) => (
            <AccordionItem key={i} value={`item-${i}`}>
              <AccordionTrigger>{faq.question}</AccordionTrigger>
              <AccordionContent>{faq.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Reveal>
    </section>
  );
}
