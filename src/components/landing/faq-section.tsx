import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
  } from "@/components/ui/accordion";
import { Section } from "./section";

const faqs = [
  {
    question: "What is the Exnus Protocol?",
    answer: "Exnus is a decentralized protocol built on Solana that provides a framework for tracking, measuring, and rewarding contributions to an ecosystem. It aims to solve coordination problems in open-source and decentralized projects.",
  },
  {
    question: "What kind of contributions are rewarded?",
    answer: "The protocol is designed to be flexible. Contributions can include code development, documentation, community management, marketing, design, and more. The community can define and weight different contribution types through governance.",
  },
  {
    question: "How is my contribution measured?",
    answer: "Contributions are evaluated through a combination of on-chain activity (e.g., merged pull requests on a linked repository), community validation, and eventually, AI-assisted analysis. The goal is to create a fair and objective measurement of value created.",
  },
  {
    question: "Why is Exnus built on Solana?",
    answer: "We chose Solana for its high throughput, low transaction fees, and robust security. This allows the protocol to process a high volume of contribution data and governance actions efficiently and affordably.",
  },
];

export function FaqSection() {
  return (
    <Section id="faq">
        <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4 font-headline">Frequently Asked Questions</h2>
        </div>
        <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="w-full">
                {faqs.map((faq, index) => (
                    <AccordionItem key={index} value={`item-${index}`} className="border-primary/20">
                        <AccordionTrigger className="text-lg text-left hover:no-underline text-foreground/90 hover:text-primary">
                            {faq.question}
                        </AccordionTrigger>
                        <AccordionContent className="text-muted-foreground text-base">
                            {faq.answer}
                        </AccordionContent>
                    </AccordionItem>
                ))}
            </Accordion>
        </div>
    </Section>
  );
}
