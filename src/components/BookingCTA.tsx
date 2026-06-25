import { motion } from "framer-motion";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";

export function BookingCTA() {
  return (
    <section className="py-24 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-6">Ready for a showroom finish?</h2>
            <p className="text-xl mb-8 opacity-90">
              Fill out the form to request a quote or book your appointment. We'll get back to you within 24 hours.
            </p>
            <ul className="space-y-4 font-medium opacity-90">
              <li className="flex items-center gap-2">✓ Flexible Scheduling</li>
              <li className="flex items-center gap-2">✓ Fully Insured & Certified</li>
              <li className="flex items-center gap-2">✓ 100% Satisfaction Guaranteed</li>
            </ul>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-card text-card-foreground p-8 rounded-xl shadow-2xl"
          >
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" placeholder="John Doe" />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="john@example.com" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="vehicle">Vehicle Make & Model</Label>
                <Input id="vehicle" placeholder="e.g. Porsche 911" />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="message">How can we help?</Label>
                <Textarea id="message" placeholder="I'm interested in a ceramic coating..." rows={4} />
              </div>
              
              <Button type="submit" className="w-full text-lg py-6" size="lg">
                Request Quote
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
