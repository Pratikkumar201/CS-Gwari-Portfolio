'use client';

import Image from 'next/image';
import Head from 'next/head';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import Experience from './components/experience';
import About from './components/about';
import Contact from './components/Contact';
import { Skills } from './skills/page';
import { Phone, Mail, Copy } from 'lucide-react';
import { useState } from 'react';

export default function Home() {
  const[showToast, setShowToast] = useState(false);
  const[toastText, setToastText] = useState('');

  const handleCopy = (text) =>{
    navigator.clipboard.writeText(text);
    setToastText(`${text} copied!`);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2000);
  }
  return (
    <>
      <Head>
        <title>Portfolio</title>
      </Head>
      <Navbar />

      <main className=" text-white py-24">
        <div className="container bg-[#9fd7f7] mx-auto px-6 flex flex-col-reverse lg:flex-row items-center justify-between md:gap-100 gap-10">
          {showToast && (
            <div className="animate-fade-in-out absolute top-20 left-1/2 transform -translate-x-1/2 bg-green-600 text-white px-4 py-2 rounded-md shadow-lg z-50 transition-opacity">
              {toastText}
            </div>
          )}
          <div className="flex-2">
            <h1 className="text-gray-900 text-3xl md:text-3xl font-bold mb-6 ">
              Hello, I’m <span className="text-cyan-600">Chander Shekher Gwari</span>
            </h1>
            <p className="text-black text-xl mb-6 max-w-xl">
              I'm an <span className="text-purple-600 font-semibold">Assistant Public Relations Officer</span> at Banaras Hindu University from 2019.
            </p>
          </div>

          <div className="flex-1 mt-3 mb-3">
            <div className="rounded-full relative overflow-hidden border-4 border-black">
              <Image
                src="/gwari.jpeg"
                alt="Chander Shekher Gwari"
                width={300}
                height={300}
                className="rounded-xl"
              />
            </div>
            <div className="flex flex-col sm:flex-row gap-4 mt-2 items-center md:ml-15 text-black">
              <div className="flex items-center gap-2">
                <Phone size={20} />
                <a href="tel:+919199081805" className="hover:text-cyan-300">+91 9199081805</a>
                <button onClick={() => handleCopy('+919199081805')} className="text-black hover:text-green-400">
                  <Copy size={18} />
                </button>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 mt-2 items-center text-black">
            <div className="flex items-center gap-2">
              <Mail size={20} />
              <a href="mailto:pratikkumar.bhumca22@gmail.com" className="hover:text-cyan-300">pratikkumar.bhumca22@gmail.com</a>
              <button onClick={() => handleCopy('pratikkumar.bhumca22@gmail.com')} className="text-black hover:text-green-400">
                <Copy size={18} />
              </button>
            </div>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-6 mt-12 mb-8 grid grid-cols-1 text-center gap-4">
          <div>
            <h2 className="text-3xl font-bold text-black">15 Y.</h2>
            <p className="text-gray-600 text-3xl">Experience</p>
          </div>
        </div>
        <About />

        <div className="container bg-[#0A1F44] shadow-sm mx-auto mt-10 px-2 py-2 flex flex-col items-center justify-center">
          <span className="text-blue-100 font-bold text-3xl text-center">Journey At DD News</span>
        </div>
        <div className="container grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 px-1 mt-10 gap-6 w-full mx-auto">
          <iframe className="w-full max-w-xl aspect-video" src="https://www.youtube.com/embed/Pap8aata0ac?si=62R7BzekcDnca0IQ" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
          <iframe className="w-full max-w-xl aspect-video" src="https://www.youtube.com/embed/2JvfaNcuAtc?si=W5Kk6ua_nYQmk1CC" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
          <iframe className="w-full max-w-xl aspect-video" src="https://www.youtube.com/embed/J8O0-3GuFFc?si=oW5M6Ck02q75Bofw" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
        </div>
      </main>
      <Contact />
      <Footer />
    </>
  );
}
