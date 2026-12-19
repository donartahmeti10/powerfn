import React from 'react';
import { FaLeaf, FaLightbulb, FaUsers } from 'react-icons/fa';

const AboutUs = () => {
  return (
    <section className="bg-gradient-to-b from-white to-gray-50 py-16 min-h-screen">
      <div className="container mx-auto px-3 sm:px-4">
        {/* Hero Seksion */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 animate-fadeIn">
            Rreth <span className="text-[#38A0F2] animate-pulse">Power FN</span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 mt-4 max-w-3xl mx-auto leading-relaxed animate-fadeIn animation-delay-300">
            Power FN është lider në zgjidhjet eko-miqësore për ngrohje dhe ftohje, duke sjellë teknologji inovative dhe komoditet në çdo shtëpi.
          </p>
        </div>

        {/* Mision dhe Vizion */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-12">
          <div className="bg-white p-4 sm:p-6 rounded-xl shadow-md hover:shadow-lg border border-[#38A0F2]/20 hover:border-[#38A0F2]/50 transform hover:-translate-y-1 transition-all duration-200 animate-fadeIn animation-delay-600">
            <FaLeaf className="text-4xl text-[#38A0F2] mb-4 animate-pulse-once" />
            <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">Mision</h3>
            <p className="text-gray-600 leading-relaxed">
              Të ofrojmë zgjidhje të qëndrueshme dhe efikase për ngrohje dhe ftohje, duke reduktuar ndikimin mjedisor dhe duke rritur komoditetin.
            </p>
          </div>
          <div className="bg-white p-4 sm:p-6 rounded-xl shadow-md hover:shadow-lg border border-[#38A0F2]/20 hover:border-[#38A0F2]/50 transform hover:-translate-y-1 transition-all duration-200 animate-fadeIn animation-delay-900">
            <FaLightbulb className="text-4xl text-[#38A0F2] mb-4 animate-pulse-once" />
            <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">Vizion</h3>
            <p className="text-gray-600 leading-relaxed">
              Të jemi pionierë në teknologjinë e energjisë së rinovueshme, duke krijuar një të ardhme të pastër dhe të rehatshme për të gjithë.
            </p>
          </div>
        </div>

        {/* Historia */}
        <div className="text-center mb-12">
          <h3 className="text-2xl sm:text-3xl font-semibold text-gray-900 mb-4 animate-fadeIn animation-delay-1200">
            Historia Jonë
          </h3>
          <p className="text-lg sm:text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed animate-fadeIn animation-delay-1500">
            E themeluar në Prishtinë, Power FN ka filluar si një vizion për të revolucionarizuar ngrohjen dhe ftohjen. Me pasion për inovacion dhe qëndrueshmëri, ne kemi zhvilluar pompa termike që kombinojnë efikasitetin me dizajnin modern.
          </p>
        </div>

        {/* CTA */}
        <div className="text-center animate-fadeIn animation-delay-1800">
          <a
            href="#contact"
            className="inline-block bg-[#38A0F2] text-white px-6 py-3 sm:px-8 sm:py-4 rounded-full font-semibold shadow-lg hover:bg-blue-600 transform hover:scale-105 transition-all duration-300"
          >
            Na Kontaktoni për të Mësuar Më Shumë
          </a>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;