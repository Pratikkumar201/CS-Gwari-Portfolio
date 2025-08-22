// components/About.js
import React from "react";
import Image from "next/image";

const About = () => (
  // <section className="container mx-auto px-6 py-12 bg-white rounded-lg shadow-md">
    <div className="container flex flex-col mx-auto px-6 py-8 rounded-lg shadow-md lg:flex-row items-center gap-8">
      <div className="lg:w-1/3 flex justify-center">
        <Image
          src="/gwari.jpeg"
          alt="Chander Shekher Gwari"
          width={200}
          height={200}
          className="rounded-full shadow-lg"
        />
      </div>
      <div className="lg:w-2/3 text-center lg:text-left ">
        <h2 className="text-3xl text-gray-700 font-bold mb-4">About Me</h2>
        <p className="text-gray-700 mb-4">
          As an <strong>Assistant Public Relations Officer</strong> at <strong>Banaras Hindu University</strong>, I bridge communication between the institution and its diverse community since 2019.
        </p>
        <p className="text-gray-700 mb-4">
          I have over 15 years of leadership experience in high-profile academic and administrative roles, managing institutional media relations, and contributing to inclusive cultural traditions.
        </p>
      </div>
    </div>
  // </section>
);

export default About;
