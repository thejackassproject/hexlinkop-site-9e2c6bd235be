/**
 * Accordion01 - Simple FAQ Accordion
 * Clean and minimal accordion for FAQs, perfect for any type of content
 * 
 * CUSTOMIZABLE MARKERS:
 * - VPN FAQs: Section title (string)
 * - Answers to your most common questions about VPNs and our services.: Section subtitle (string)
 * - __ITEMS__: Accordion items (array of {question, answer})
 */

import React from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

interface AccordionItem {
  question: string;
  answer: string;
}

interface Ddd77cfProps {
  title?: string;
  subtitle?: string;
  items?: AccordionItem[];
}

function Ddd77cf({
  title = "VPN FAQs",
  subtitle = "Answers to your most common questions about VPNs and our services.",
  items = [
    { question: "What makes a VPN the best?", answer: "The best VPNs offer fast speeds, strong encryption, no-logs policies, and wide server coverage. We compare the top ones here." },
    { question: "How do you compare VPN services?", answer: "Our expert reviews analyze features like security, performance, pricing, and user experience to help you choose the right VPN." },
    { question: "Is using a VPN legal?", answer: "Yes, VPNs are legal in most countries. They enhance privacy and security without violating laws when used responsibly." }
  ],
}: Ddd77cfProps) {
  return (
    <section className="py-16 px-6 lg:py-24">
      <div className="container mx-auto max-w-4xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl mb-4">
            {title}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {subtitle}
          </p>
        </div>

        {/* Accordion */}
        <Accordion type="single" collapsible className="w-full">
          {items.map((item, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger className="text-left hover:no-underline">
                <span className="text-lg font-medium">{item.question}</span>
              </AccordionTrigger>
              <AccordionContent>
                <p className="text-muted-foreground leading-relaxed">
                  {item.answer}
                </p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        {/* CTA */}
        <div className="mt-12 text-center">
          <p className="text-muted-foreground mb-4">
            Still have questions?
          </p>
          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow hover:bg-primary/90 transition-colors"
          >
            Contact Us
          </a>
        </div>
      </div>
    </section>
  );
}

export default Ddd77cf;
