import React, { useState, useEffect } from 'react';
import 'aos/dist/aos.css';
import AOS from 'aos';
const image1 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const image2 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";

const ItemsSections = () => {
  const [currentImage, setCurrentImage] = useState(0);
  const images = [image1, image2];

  useEffect(() => {
    AOS.init({ duration: 800, easing: 'ease-out', once: true });
    
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <section className="relative py-6 md:py-12 bg-white text-gray-800 overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-0 w-64 h-64 bg-gray-100/50 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-gray-100/50 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-4 md:gap-8 lg:gap-12">
          <div 
            className="lg:w-1/2 space-y-3 md:space-y-4 mt-6 md:mt-0 text-center lg:text-left"
            data-aos="fade-right"
          >
            <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-extrabold leading-tight text-gray-900">
              Pompat Termike
              <span className="block text-gray-600 text-xl sm:text-2xl lg:text-3xl xl:text-4xl mt-1 md:mt-2">
                Efikasitet dhe Komoditet
              </span>
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-gray-600 leading-relaxed mx-auto lg:mx-0 max-w-[600px] lg:max-w-none">
              Zbuloni pompat termike, një zgjidhje inovative për ngrohje dhe ftohje me efikasitet të lartë.
            </p>
            <ul className="space-y-2 md:space-y-3 text-gray-600 mx-auto lg:mx-0 max-w-max">
              {[
                "COP 4.30 për kursim maksimal të energjisë",
                "Funksionon deri në -22°C me teknologji DC Inverter",
                "Ngrohje deri në 60°C për komoditet optimal"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-2">
                  <svg className="w-4 h-4 md:w-5 md:h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-xs sm:text-sm md:text-base">{item}</span>
                </li>
              ))}
            </ul>
            <div className="flex justify-center lg:justify-start">
              <a
                href="#contact"
                className="inline-block px-4 py-2 md:px-6 md:py-3 bg-gray-800 text-white font-semibold rounded-full shadow-lg hover:bg-gray-700 transition-all duration-300 text-xs sm:text-sm md:text-base"
                data-aos="fade-up"
                data-aos-delay="100"
              >
                Mësoni Më Shumë
              </a>
            </div>
          </div>

          <div 
            className="w-full lg:w-1/2 relative h-[60vh] min-h-[400px] md:h-[70vh] lg:h-[80vh]"
            data-aos="fade-up"
          >
            {images.map((img, index) => (
              <div
                key={index}
                className="absolute inset-0 w-full h-full"
                style={{
                  opacity: currentImage === index ? 1 : 0,
                  transform: currentImage === index ? 'scale(1)' : 'scale(0.95)',
                  zIndex: currentImage === index ? 10 : 1,
                  transition: 'opacity 0.7s ease-in-out, transform 0.7s ease-in-out'
                }}
              >
                <img
                  src={img}
                  alt={`Heat Pump ${index + 1}`}
                  className="w-full h-full object-contain object-center"
                  style={{ maxWidth: '100%', maxHeight: '100%' }}
                />
              </div>
            ))}
            
            <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-3 z-20">
              {images.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentImage(i)}
                  className={`w-4 h-4 rounded-full transition-all ${
                    currentImage === i ? 'bg-gray-800 w-8' : 'bg-gray-300'
                  }`}
                  aria-label={`Show image ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ItemsSections;