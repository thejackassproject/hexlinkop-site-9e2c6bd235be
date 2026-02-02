/**
 * Accordion01 - Simple FAQ Accordion
 * Clean and minimal accordion for FAQs, perfect for any type of content
 * 
 * CUSTOMIZABLE MARKERS:
 * - VPN Services FAQs: Section title (string)
 * - Frequently Asked Questions About Our VPN Services: Section subtitle (string)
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

interface Accordion01Props {
  title?: string;
  subtitle?: string;
  items?: AccordionItem[];
}

function D28183a({
  title = "VPN Services FAQs",
  subtitle = "Frequently Asked Questions About Our VPN Services",
  items = [
    { question: "What makes a VPN service the best?", answer: "The best VPNs offer fast speeds, strong encryption, a no-logs policy, and wide server coverage. We compare top providers to highlight those excelling in security and performance." },
    { question: "How do I choose the right VPN service?", answer: "Consider your needs like speed, number of devices, and budget. Our comparisons guide you to the top VPNs that match your requirements." },
    { question: "Are VPN services legal and safe?", answer: "Yes, reputable VPNs are legal in most countries and prioritize user safety with advanced encryption. We only recommend verified, trustworthy services." },
    { question: "Can I use VPN services on multiple devices?", answer: "Absolutely. Our featured VPNs support various devices, including phones, tablets, and computers, with options for unlimited connections in premium plans." }
  ],
}: Accordion01Props) {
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

export default D28183a;
