import React from "react";

const About = () => {
  return (
    <div className="animate-fade">
    <div className="w-full bg-white text-gray-800">

      {/* HEADER */}
      <section className="bg-green-600 text-white py-20 px-6 text-center">
        <h1 className="text-4xl font-bold">About Our College</h1>
        <p className="text-lg max-w-2xl mx-auto mt-3">
          Learn more about our institution, values, and goals.
        </p>
      </section>

      {/* ABOUT COLLEGE */}
      <section className="py-16 px-6 max-w-5xl mx-auto">
        <h2 className="text-3xl font-semibold text-green-600 mb-4">
          About the College
        </h2>
        <p className="text-gray-700 leading-relaxed">
          Our college is committed to nurturing young minds and preparing 
          them for a bright and successful future. With experienced faculty, 
          modern infrastructure, and a diverse range of programs, we aim to 
          provide quality education that meets global standards.
          <br /><br />
          We encourage creativity, innovation, and holistic development, ensuring 
          that students grow not only academically but also personally and socially.
        </p>
      </section>

      {/* MISSION */}
      <section className="py-16 px-6 max-w-5xl mx-auto bg-gray-50 border-y">
        <h2 className="text-3xl font-semibold text-green-600 mb-4">
          Our Mission
        </h2>
        <p className="text-gray-700 leading-relaxed">
          Our mission is to provide accessible, affordable, and high-quality 
          education while fostering a safe, inclusive, and inspiring environment 
          for all learners.  
          <br /><br />
          We strive to empower students with knowledge, ethical values, 
          life skills, and confidence to excel in a rapidly changing world.
        </p>
      </section>

      {/* VISION */}
      <section className="py-16 px-6 max-w-5xl mx-auto">
        <h2 className="text-3xl font-semibold text-green-600 mb-4">
          Our Vision
        </h2>
        <p className="text-gray-700 leading-relaxed">
          Our vision is to become a leading educational institution recognized 
          for academic excellence, innovation, and student-centered learning.  
          <br /><br />
          We aim to inspire future leaders, thinkers, and professionals who will 
          make meaningful contributions to society and shape a better tomorrow.
        </p>
      </section>
      </div>
    </div>
  );
};

export default About;
