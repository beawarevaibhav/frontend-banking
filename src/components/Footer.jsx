import React from "react";
import { Facebook, Twitter, Linkedin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-blue-950 text-gray-300 pt-14 pb-6">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-10">

        {/* LEFT SECTION */}
        <div>
          <h2 className="text-xl font-bold text-white mb-3">
            BankManagePro
          </h2>
          <p className="text-sm mb-4">
            Your trusted partner in digital banking solutions.
          </p>

          <div className="flex gap-3 mt-4">
            <span className="bg-blue-900 px-3 py-1 rounded text-xs">
              RBI Compliant
            </span>
            <span className="bg-green-700 px-3 py-1 rounded text-xs">
              SSL Secure
            </span>
          </div>
        </div>

        {/* QUICK LINKS */}
        <div>
          <h3 className="text-white font-semibold mb-4">
            Quick Links
          </h3>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-white cursor-pointer">Dashboard</li>
            <li className="hover:text-white cursor-pointer">Accounts</li>
            <li className="hover:text-white cursor-pointer">Transactions</li>
            <li className="hover:text-white cursor-pointer">Loans</li>
            <li className="hover:text-white cursor-pointer">Support</li>
          </ul>
        </div>

        {/* CONTACT */}
        <div>
          <h3 className="text-white font-semibold mb-4">
            Contact Us
          </h3>

          <p className="text-sm mb-4">
            Email: support@bankmanagepro.com
          </p>

          <div className="flex gap-4">
            <Facebook className="hover:text-white cursor-pointer" size={20} />
            <Twitter className="hover:text-white cursor-pointer" size={20} />
            <Linkedin className="hover:text-white cursor-pointer" size={20} />
          </div>
        </div>
      </div>

      {/* BOTTOM COPYRIGHT */}
      <div className="border-t border-blue-800 mt-10 pt-6 text-center text-sm text-gray-400">
        © 2026 BankManagePro. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;