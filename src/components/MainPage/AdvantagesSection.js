import React from 'react';

const AdvantagesSection = () => {
  return (
    <section className="bg-gradient-to-b from-white to-gray-50 py-16">
      <div className="container mx-auto px-3 sm:px-4">
        <h2 data-aos="fade-down" className="text-3xl sm:text-4xl font-extrabold text-center mb-10 text-gray-900 animate-fadeIn">
          Pse Pompat Termike të{' '}
          <span className="text-[#38A0F2] animate-pulse">Power FN</span>?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          <div data-aos="flip-down" className="bg-white p-4 sm:p-6 rounded-xl shadow-md hover:shadow-lg border border-[#38A0F2]/20 hover:border-[#38A0F2]/50 transform hover:-translate-y-1 transition-all duration-200 animate-fadeIn animation-delay-300">
            <svg
              className="w-10 h-10 sm:w-12 sm:h-12 text-[#38A0F2] mb-4 animate-pulse-once"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M13 10V3L4 14h7v7l9-11h-7z"
              ></path>
            </svg>
            <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">
              Efikasitet i Jashtëzakonshëm
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Kurseni deri në 50% të energjisë me teknologjinë DC Inverter dhe COP deri në 4.30, për një shtëpi më ekonomike.
            </p>
          </div>
          <div data-aos="flip-down" className="bg-white p-4 sm:p-6 rounded-xl shadow-md hover:shadow-lg border border-[#38A0F2]/20 hover:border-[#38A0F2]/50 transform hover:-translate-y-1 transition-all duration-200 animate-fadeIn animation-delay-600">
            <svg
              className="w-10 h-10 sm:w-12 sm:h-12 text-[#38A0F2] mb-4 animate-pulse-once"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              ></path>
            </svg>
            <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">
              Komoditet në Çdo Stinë
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Ngrohje deri në 60°C dhe ftohje efikase, edhe në -25°C, me gaz R32 dhe R410A miqësor ndaj mjedisit.
            </p>
          </div>
          <div data-aos="flip-down" className="bg-white p-4 sm:p-6 rounded-xl shadow-md hover:shadow-lg border border-[#38A0F2]/20 hover:border-[#38A0F2]/50 transform hover:-translate-y-1 transition-all duration-200 animate-fadeIn animation-delay-900">
            <svg
              className="w-10 h-10 sm:w-12 sm:h-12 text-[#38A0F2] mb-4 animate-pulse-once"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              ></path>
            </svg>
            <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">
              Instalim i Thjeshtë
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Monoblock dizajn pa nevojë për pajisje shtesë, me instalim të shpejtë.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AdvantagesSection;