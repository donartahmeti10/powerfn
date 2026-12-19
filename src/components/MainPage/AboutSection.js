import React from 'react';

const AboutSection = () => {
  return (
    <section className="bg-blue-50 py-20">
      <div className="container mx-auto flex flex-col md:flex-row items-center">
        <div className="md:w-1/2">
          <h2 className="text-3xl font-bold mb-4">Rreth Power FN</h2>
          <p className="text-lg mb-6">
            Power FN është lider në Kosovë për zgjidhje inovative në fushën e pompat termike dhe pajisjeve industriale. Me vite përvojë, ne ofrojmë produkte cilësore dhe shërbime të besueshme për klientët tanë.
          </p>
        </div>
        <div className="md:w-1/2 mt-10 md:mt-0">
          <img src="https://example.invalid" alt="Rreth Power FN" className="rounded-lg shadow-lg" />
        </div>
      </div>
    </section>
  );
};

export default AboutSection;