import React from "react";
import { Truck, ShieldCheck, Headphones } from "lucide-react";

const Service = () => {
  return (
    <section className="py-20 bg-pink-50">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold mb-3">
            Our Services
          </h2>
          <p className="text-gray-600 text-sm">
            We provide premium service for our customers
          </p>
        </div>

        {/* Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* Card 1 */}
          <div className="bg-white p-8 text-center rounded shadow-sm hover:shadow-lg transition">
            <div className="flex justify-center mb-5">
              <Truck size={40} className="text-black" />
            </div>
            <h3 className="text-lg font-semibold mb-2">
              Free Shipping
            </h3>
            <p className="text-sm text-gray-600">
              Free worldwide shipping on all orders above $100.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-white p-8 text-center rounded shadow-sm hover:shadow-lg transition">
            <div className="flex justify-center mb-5">
              <ShieldCheck size={40} className="text-black" />
            </div>
            <h3 className="text-lg font-semibold mb-2">
              Secure Payment
            </h3>
            <p className="text-sm text-gray-600">
              Your payments are safe and secure with us.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-white p-8 text-center rounded shadow-sm hover:shadow-lg transition">
            <div className="flex justify-center mb-5">
              <Headphones size={40} className="text-black" />
            </div>
            <h3 className="text-lg font-semibold mb-2">
              24/7 Support
            </h3>
            <p className="text-sm text-gray-600">
              Our support team is available anytime to help you.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Service;
