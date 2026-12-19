
const portfolioFetch = async (..._args) => { throw new Error('Network disabled in this source snapshot.'); };
import React, { useState } from 'react';

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [status, setStatus] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('Duke dërguar...');

    try {
      const response = await portfolioFetch('https://example.invalid', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus('Mesazhi u dërgua me sukses!');
        setFormData({ name: '', email: '', message: '' });
      } else {
        setStatus('Diçka shkoi keq. Ju lutem provoni përsëri.');
      }
    } catch (error) {
      setStatus('Gabim gjatë dërgimit. Ju lutem provoni përsëri.');
    }
  };

  return (
    <section id="contact" className="py-20 bg-white text-gray-900">
      <div data-aos="fade-right" className="container mx-auto px-4">
        <h2 className="text-5xl font-extrabold text-center mb-12 text-gray-900 animate-fadeIn">
          Kontaktoni <span className="text-[#38A0F2]">Power FN</span>
        </h2>
        <div className="flex flex-col lg:flex-row gap-12">
          <div className="lg:w-1/2 p-8 rounded-2xl bg-gradient-to-r from-[#38A0F2]/10 to-white shadow-lg animate-fadeIn">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="relative group">
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Emri"
                  className="w-full p-4 bg-white border border-gray-300 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:border-[#38A0F2] focus:ring-2 focus:ring-[#38A0F2]/50 transition-all duration-300 group-hover:shadow-md"
                  required
                />
                <span className="absolute inset-y-0 right-4 flex items-center text-[#38A0F2] group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </span>
              </div>
              <div className="relative group">
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email"
                  className="w-full p-4 bg-white border border-gray-300 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:border-[#38A0F2] focus:ring-2 focus:ring-[#38A0F2]/50 transition-all duration-300 group-hover:shadow-md"
                  required
                />
                <span className="absolute inset-y-0 right-4 flex items-center text-[#38A0F2] group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </span>
              </div>
              <div className="relative group">
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Mesazhi juaj"
                  className="w-full p-4 bg-white border border-gray-300 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:border-[#38A0F2] focus:ring-2 focus:ring-[#38A0F2]/50 transition-all duration-300 group-hover:shadow-md h-40"
                  required
                ></textarea>
                <span className="absolute top-4 right-4 text-[#38A0F2] group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
                  </svg>
                </span>
              </div>
              <button
                type="submit"
                className="w-full bg-[#38A0F2] text-white py-4 rounded-full font-semibold hover:bg-blue-600 transform hover:scale-105 transition-all duration-300"
              >
                Dërgo Mesazhin
              </button>
            </form>
            {status && (
              <p className="mt-4 text-center text-lg text-[#38A0F2] animate-fadeIn">{status}</p>
            )}
          </div>
          <div className="lg:w-1/2 flex flex-col justify-center animate-fadeIn animation-delay-300">
            <h3 data-aos="fade-left" className="text-2xl font-semibold mb-6 text-[#38A0F2]">
              Na Kontaktoni Direkt
            </h3>
            <div className="space-y-6">
              <div className="flex items-center gap-4 group">
                <svg
                  className="w-8 h-8 text-[#38A0F2] group-hover:animate-bounce transition-all duration-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                </svg>
                <p data-aos="fade-left">Ferizaj, Kosovë</p>
              </div>
              <div className="flex items-center gap-4 group">
                <svg
                  className="w-8 h-8 text-[#38A0F2] group-hover:animate-bounce transition-all duration-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
                <p data-aos="fade-left">+000 000 000
                    <br />
                  +000 000 000
                </p>
              </div>
              <div className="flex items-center gap-4 group">
                <svg
                  className="w-8 h-8 text-[#38A0F2] group-hover:animate-bounce transition-all duration-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                <p data-aos="fade-left">portfolio@example.invalid</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;