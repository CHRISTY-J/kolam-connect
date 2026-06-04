'use client';

import { Mail, Phone, MapPin, Instagram, Linkedin, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      {/* Main Footer */}
      <div className="px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-primary-foreground rounded-lg flex items-center justify-center">
                  <span className="text-primary font-bold text-lg">K</span>
                </div>
                <span className="font-bold text-xl">Kolam Connect</span>
              </div>
              <p className="text-primary-foreground/80">
                Unlocking the value of hidden talent through traditional art.
              </p>
            </div>

            {/* Links */}
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-primary-foreground/80">
                <li><a href="#designs" className="hover:text-primary-foreground transition">Browse Designs</a></li>
                <li><a href="#how-it-works" className="hover:text-primary-foreground transition">How It Works</a></li>
                <li><a href="#for-artists" className="hover:text-primary-foreground transition">For Artists</a></li>
                <li><a href="#" className="hover:text-primary-foreground transition">About Us</a></li>
              </ul>
            </div>

            {/* Support */}
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-primary-foreground/80">
                <li><a href="#" className="hover:text-primary-foreground transition">Contact Us</a></li>
                <li><a href="#" className="hover:text-primary-foreground transition">FAQ</a></li>
                <li><a href="#" className="hover:text-primary-foreground transition">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-primary-foreground transition">Terms of Service</a></li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <ul className="space-y-3 text-primary-foreground/80">
                <li className="flex items-center gap-2">
                  <Mail size={18} />
                  <span>hello@kolamconnect.com</span>
                </li>
                <li className="flex items-center gap-2">
                  <Phone size={18} />
                  <span>+91 9876 543 210</span>
                </li>
                <li className="flex items-center gap-2">
                  <MapPin size={18} />
                  <span>Bengaluru, India</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Social Links */}
          <div className="border-t border-primary-foreground/20 pt-8">
            <div className="flex justify-between items-center flex-col sm:flex-row gap-6">
              <div className="flex gap-6">
                <a href="#" className="hover:text-primary-foreground/60 transition">
                  <Instagram size={20} />
                </a>
                <a href="#" className="hover:text-primary-foreground/60 transition">
                  <Linkedin size={20} />
                </a>
                <a href="#" className="hover:text-primary-foreground/60 transition">
                  <Twitter size={20} />
                </a>
              </div>
              <p className="text-primary-foreground/80 text-sm">
                Copyright © 2026 Kolam Connect. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
