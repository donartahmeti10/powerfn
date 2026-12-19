import React from 'react';
const bg = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";

const HeroSection = () => {
  return (
<section
      className="relative flex items-center justify-center text-white bg-[linear-gradient(to_right,#38A0F2,#1E3A8A)]"
      style={{
        minHeight: "calc(var(--vh, 1vh) * 80)",
        width: "100%",
      }}
    >      <div className="absolute inset-0 overflow-hidden">
        <img
          src={bg}
          alt="Power FN - Komfort dhe Efikasitet për Shtëpinë Tuaj"
          className="w-full h-full object-cover opacity-70 md:transform md:hover:scale-105 transition-transform duration-1000"
        />
        <div className="absolute inset-0 bg-black opacity-50"></div>
      </div>
      <div className="container mx-auto text-center relative z-10 px-4 sm:px-6">
        <p  data-aos="fade-down" className="text-lg sm:text-xl mb-4 font-medium animate-fadeIn drop-shadow-md">
          Power FN - Zgjidhje për një jetë më të lehtësueshme
        </p>
    <h1 data-aos="fade-right" className="text-2xl sm:text-3xl md:text-4xl font-extrabold mb-6 leading-tight animate-fadeIn animation-delay-300 drop-shadow-lg md:bg-clip-text md:text-transparent md:bg-gradient-to-r md:from-white md:to-[#38A0F2]">
  Shtëpia Juaj, Ngrohur me <br className="block md:hidden" />
  <span className="text-4xl sm:text-4xl md:text-transparent text-[#38A0F2] block md:inline font-bold">
    Power FN
  </span>
</h1>

    <p 
  data-aos="fade-left" 
  className="text-lg sm:text-xl md:text-2xl mb-8 font-light max-w-2xl mx-auto animate-fadeIn animation-delay-600 drop-shadow-md"
>
  Pompa Termike tek Power FN – zgjedhja ideale për ngrohje dhe ftohje moderne, ekonomike dhe ekologjike, për një jetë më komode dhe më të thjeshtë.
</p>

        <a data-aos="fade-up"
          href="#contact"
          className="inline-block bg-white text-[#38A0F2] px-6 py-3 sm:px-8 sm:py-4 rounded-full font-semibold shadow-lg hover:bg-blue-100 transform hover:scale-105 transition-transform duration-300 animate-fadeIn animation-delay-900"
        >
          Zbuloni Komfortin e Vërtetë
        </a>
      </div>
    </section>
  );
};

export default HeroSection;
