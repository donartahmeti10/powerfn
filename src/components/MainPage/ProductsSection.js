import React, { useState } from 'react';
import TrueFocus from '../TrueFocus';

const ProductsSection = () => {
  const [activeTab, setActiveTab] = useState(0);

  const products = [
    {
      name: 'R32 Monoblock 18.5KW',
      description: 'Ngrohje dhe ftohje efikase me gaz R32, ideal për shtëpi moderne.',
      features: [
        'COP 4.30 për kursim maksimal të energjisë',
        'Funksionon deri në -22°C me DC Inverter',
        'Ngrohje deri në 60°C për komoditet',
      ],
    },
    {
      name: 'R410A Monoblock 18KW',
      description: 'Performancë e besueshme në kushte ekstreme me teknologji EVI.',
      features: [
        'COP 4.20 dhe A+++ për efikasitet',
        'Funksionon deri në -25°C',
        'Ngrohje deri në 55°C',
      ],
    },
    {
      name: 'R410A Monoblock 24KW',
      description: 'Fuqi e lartë për hapësira të mëdha, me dizajn monoblock.',
      features: [
        'EVI kompresor për performancë të lartë',
        'COP 4.20 dhe A+++ për mjedis të pastër',
        'Ngrohje deri në 55°C',
      ],
    },
  ];

  return (
    <section className="relative py-16 bg-[radial-gradient(circle_at_center,#38A0F2_0%,#1E3A8A_100%)] text-white">
      <div className="container mx-auto px-3 sm:px-4">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-center mb-10">
          <span className="opacity-90">Zbuloni Pompat Termike të</span>{' '}
          <TrueFocus
            sentence="Power FN"
            manualMode={false}
            blurAmount={5}
            borderColor="#38A0F2"
            glowColor="rgba(56, 160, 242, 0.6)"
            animationDuration={0.5}
            pauseBetweenAnimations={1}
            className="inline-block text-white"
          />
        </h2>
        <div className="flex flex-col md:flex-row gap-4 md:gap-6">
          <div className="md:w-1/3 flex flex-col gap-3 sm:gap-4">
            {products.map((product, index) => (
              <button
                key={index}
                onClick={() => setActiveTab(index)}
                className={`p-3 sm:p-4 rounded-lg backdrop-blur-md bg-white/10 text-left transition-all duration-200 ${
                  activeTab === index
                    ? 'bg-white/20 border border-[#38A0F2]/30'
                    : 'hover:bg-white/15'
                }`}
              >
                <svg
                  className="w-6 h-6 sm:w-8 sm:h-8 text-white mb-2 animate-spin-slow"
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
                <h3 className="text-lg sm:text-xl font-semibold">{product.name}</h3>
              </button>
            ))}
          </div>
          <div data-aos="zoom-in-left" className="md:w-2/3 bg-white/10 backdrop-blur-md p-6 sm:p-8 rounded-xl shadow-sm animate-fadeIn">
            <h3 className="text-xl sm:text-2xl font-semibold mb-4">{products[activeTab].name}</h3>
            <p className="text-base sm:text-lg mb-6">{products[activeTab].description}</p>
            <ul className="space-y-2">
              {products[activeTab].features.map((feature, idx) => (
                <li key={idx} className="flex items-center gap-2 animate-pulse-once">
                  <svg
                    className="w-4 h-4 sm:w-5 sm:h-5 text-[#38A0F2]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M5 13l4 4L19 7"
                    ></path>
                  </svg>
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;