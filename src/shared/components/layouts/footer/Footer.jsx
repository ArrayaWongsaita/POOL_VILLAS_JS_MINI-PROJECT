import React from "react";
import { MapPin, Phone, MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand Section */}
          <div>
            <h3 className="text-white text-xl font-bold mb-4">
              Phuket Pool Villas
            </h3>
            <p className="text-gray-400 leading-relaxed">
              Your trusted luxury pool villa reseller in Phuket, Thailand.
              Discover premium properties across the island&apos;`s most
              desirable locations.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-4">
              Quick Links
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="/buy"
                  className="text-gray-400 hover:text-white transition-colors duration-200"
                >
                  Buy
                </a>
              </li>
              <li>
                <a
                  href="/rent"
                  className="text-gray-400 hover:text-white transition-colors duration-200"
                >
                  Rent
                </a>
              </li>
              <li>
                <a
                  href="/book-viewing"
                  className="text-gray-400 hover:text-white transition-colors duration-200"
                >
                  Book Viewing
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  className="text-gray-400 hover:text-white transition-colors duration-200"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Section */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-4">Contact</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-gray-400 shrink-0 mt-1" />
                <span className="text-gray-400">Phuket, Thailand</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-gray-400 shrink-0 mt-1" />
                <div className="flex flex-col">
                  <a
                    href="tel:+6661095155"
                    className="text-gray-400 hover:text-white transition-colors duration-200"
                  >
                    +66 610000000 (Thai/English)
                  </a>
                  <a
                    href="tel:+66925676621"
                    className="text-gray-400 hover:text-white transition-colors duration-200"
                  >
                    +66 92 5000000 (English/Russian)
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MessageCircle className="w-5 h-5 text-gray-400 shrink-0 mt-1" />
                <a
                  href="https://wa.me/6661095155"
                  className="text-gray-400 hover:text-white transition-colors duration-200"
                >
                  WhatsApp: +66 610000000
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 pt-8 text-center">
          <p className="text-gray-500 text-sm">
            © 2025 Phuket Pool Villas. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
