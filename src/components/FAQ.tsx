import { motion } from "framer-motion";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./ui/accordion";

const faqs = [
  {
    question: "How long does ceramic coating last?",
    answer: "Depending on the package and maintenance, a ceramic coating can last anywhere from 1 to 5 years. We provide full aftercare instructions."
  },
  {
    question: "Do I need to leave my car overnight?",
    answer: "For basic details, it takes 2-4 hours. For full paint correction and ceramic coatings, we typically need the vehicle for 1-2 days."
  },
  {
    question: "What is paint correction?",
    answer: "Paint correction is the process of safely removing surface imperfections like swirl marks, scratches, and oxidation through machine polishing to restore a perfect finish."
  }
];

export function FAQ() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Frequently Asked Questions</h2>
          </div>
          
          <Accordion className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-lg font-medium text-left">{faq.question}</AccordionTrigger>
                <AccordionContent className="text-base text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
