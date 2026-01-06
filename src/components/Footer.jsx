import React from "react";
import { Facebook, Instagram, Twitter } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gray-100 text-gray-700">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div>
            <h2 className="text-2xl font-bold text-black mb-4">MOLLEE</h2>
            <p className="text-sm leading-relaxed">
              Premium fashion store bringing you the latest trends with comfort
              and style.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-black mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li className="hover:text-black cursor-pointer">Home</li>
              <li className="hover:text-black cursor-pointer">Shop</li>
              <li className="hover:text-black cursor-pointer">Blog</li>
              <li className="hover:text-black cursor-pointer">Contact</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-black mb-4">Help</h3>
            <ul className="space-y-2 text-sm">
              <li className="hover:text-black cursor-pointer">FAQ</li>
              <li className="hover:text-black cursor-pointer">Shipping</li>
              <li className="hover:text-black cursor-pointer">Returns</li>
              <li className="hover:text-black cursor-pointer">Support</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-black mb-4">Follow Us</h3>
            <div className="flex gap-4">
              <Facebook className="w-5 h-5 cursor-pointer hover:text-black" />
              <Instagram className="w-5 h-5 cursor-pointer hover:text-black" />
              <Twitter className="w-5 h-5 cursor-pointer hover:text-black" />
            </div>
          </div>
        </div>

        <div className="border-t mt-10 pt-6 text-center text-sm">
          © {new Date().getFullYear()} MOLLEE. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
