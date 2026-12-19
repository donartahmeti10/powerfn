import React from 'react';

const Product = () => {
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
    <section className="bg-gradient-to-b from-white to-gray-50 py-16 min-h-screen">
      <div className="container mx-auto px-3 sm:px-4">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-center mb-10 text-gray-900 animate-fadeIn">
          Produktet tona nga <span className="text-[#38A0F2] animate-pulse">Power FN</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {products.map((product, index) => (
            <div
              key={index}
              className="bg-white p-4 sm:p-6 rounded-xl shadow-md hover:shadow-lg border border-[#38A0F2]/20 hover:border-[#38A0F2]/50 transform hover:-translate-y-1 transition-all duration-200 animate-fadeIn"
              style={{ animationDelay: `${index * 300}ms` }}
            >
              <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">
                {product.name}
              </h3>
              <p className="text-gray-600 mb-4 leading-relaxed">{product.description}</p>
              <ul className="space-y-2">
                {product.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-gray-600">
                    <svg
                      className="w-4 h-4 text-[#38A0F2]"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Product;