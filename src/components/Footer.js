import React from 'react';
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaFacebook, FaInstagram, FaTiktok } from 'react-icons/fa';
const shqipPowerLogo = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-b from-[#1E3A8A] to-[#38A0F2] text-white py-12">
      <div className="container mx-auto px-3 sm:px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 md:gap-8">
          <div className="animate-fadeIn">
            <h3 className="text-2xl font-bold mb-4">
              <span className="text-[#38A0F2] animate-pulse">Power FN</span>
            </h3>
            <p className="text-base sm:text-lg leading-relaxed">
              Zgjidhje elegante dhe eko-miqësore për ngrohje dhe ftohje, që sjellin komoditet në shtëpinë tuaj.
            </p>
          </div>

          <div className="animate-fadeIn animation-delay-600">
            <h4 className="text-lg sm:text-xl font-semibold mb-4">Na Kontaktoni</h4>
            <ul className="space-y-2">
              <li className="flex items-center gap-2">
                <FaMapMarkerAlt className="text-xl text-[#38A0F2]" />
                <span className="text-base sm:text-lg">Ferizaj, Kosovë</span>
              </li>
              <li className="flex items-center gap-2">
                <FaPhone className="text-xl text-[#38A0F2]" />
                <span className="text-base sm:text-lg">
                  +000 000 000<br />+000 000 000
                </span>
              </li>
              <li className="flex items-center gap-2">
                <FaEnvelope className="text-xl text-[#38A0F2]" />
                <a href="mailto:portfolio@example.invalid">portfolio@example.invalid</a>
              </li>
            </ul>
          </div>

          <div className="animate-fadeIn animation-delay-900">
            <h4 className="text-lg sm:text-xl font-semibold mb-4">Na Ndiqni</h4>
            <div className="flex gap-4">
              <a href="https://example.invalid" target="_blank" rel="noopener noreferrer"
                className="p-2 rounded-full border border-white/20 hover:border-[#38A0F2]/50 transition-all duration-200">
                <FaFacebook className="text-2xl sm:text-3xl text-white" />
              </a>
              <a href="https://example.invalid" target="_blank" rel="noopener noreferrer"
                className="p-2 rounded-full border border-white/20 hover:border-[#38A0F2]/50 transition-all duration-200">
                <FaInstagram className="text-2xl sm:text-3xl text-white" />
              </a>
              <a href="https://example.invalid" target="_blank" rel="noopener noreferrer"
                className="p-2 rounded-full border border-white/20 hover:border-[#38A0F2]/50 transition-all duration-200">
                <FaTiktok className="text-2xl sm:text-3xl text-white" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/20 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
          <p>© {new Date().getFullYear()} Power FN. Të gjitha të drejtat e rezervuara.</p>
          <div className="flex items-center gap-2">
            <span>Made by</span>
            <img src={shqipPowerLogo} alt="Shqip Power" className="w-24 h-auto " />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
