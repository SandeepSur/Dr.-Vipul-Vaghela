export function Footer() {
  return (
    <footer className="bg-foreground text-background py-12">
      <div className="container mx-auto px-4 max-w-6xl grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="md:col-span-2">
          <div className="font-heading font-bold text-2xl tracking-tighter mb-4">
            PREMIUM<span className="text-gray-400">DETAILS</span>
          </div>
          <p className="text-gray-400 max-w-sm">
            Elevating automotive perfection through meticulous detailing, paint correction, and ceramic coatings.
          </p>
        </div>
        
        <div>
          <h4 className="font-bold mb-4">Contact</h4>
          <ul className="space-y-2 text-gray-400">
            <li>123 Detailing Blvd</li>
            <li>Los Angeles, CA 90001</li>
            <li>(555) 123-4567</li>
            <li>info@premiumdetails.com</li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-bold mb-4">Hours</h4>
          <ul className="space-y-2 text-gray-400">
            <li>Mon - Fri: 8am - 6pm</li>
            <li>Saturday: 9am - 4pm</li>
            <li>Sunday: Closed</li>
          </ul>
        </div>
      </div>
      
      <div className="container mx-auto px-4 max-w-6xl mt-12 pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
        &copy; {new Date().getFullYear()} Premium Auto Details. All rights reserved.
      </div>
    </footer>
  );
}
