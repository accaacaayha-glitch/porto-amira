import React from 'react';

export default function Contact() {
  return (
    <section id="contact" className="py-20 px-4 bg-gradient-to-br from-blue-600 via-blue-400 to-white text-center">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold mb-4 text-white">Hubungi Saya</h2>
        <p className="text-xl text-white/90 mb-8">
          Tertarik bekerja sama atau diskusi santai?
        </p>
        <div className="flex justify-center gap-4">
          <a
            href="mailto:your.email@example.com"
            className="px-8 py-3 bg-black text-yellow-300 rounded-full font-semibold hover:bg-gray-900 hover:scale-105 transition-all duration-300 flex items-center gap-2"
          >
            <span>Kirim Email</span>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
              <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}