"use client";

import Image from "next/image";
import React from "react";

const Testimonial = () => {
  const testimonials = [
    {
      src: "/testimoni1.png",
      name: "Anna Müller",
      company: "Marketing Director, Siemens AG",
      text: "Working with this developer was a pleasure. The communication was smooth, deadlines were met, and the final website exceeded our expectations both in design and functionality.",
    },
    {
      src: "/testimoni3.png",
      name: "Lukas Schneider",
      company: "CTO, Deutsche Telekom",
      text: "He demonstrated strong technical expertise and great attention to detail. Our internal dashboard became much faster and easier to use thanks to his clean code and problem-solving approach.",
    },
    {
      src: "/testimoni2.png",
      name: "Sofia Becker",
      company: "Product Manager, Zalando SE",
      text: "Professional, reliable, and creative. The project was delivered on time with impressive results — we saw a 30% improvement in user engagement after the redesign.",
    },
  ];

  return (
    <section id="testimonials" className="py-16">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-6xl font-bold text-center mb-10 text-gray-800">
          Testimonials
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((t, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-md p-6 flex flex-col items-center text-center hover:shadow-lg transition duration-300"
            >
              <Image
                src={t.src}
                alt={t.name}
                width={120}
                height={120}
                className="rounded-full object-cover mb-4 w-28 h-28"
              />
              <p className="text-gray-700 text-sm mb-4 leading-relaxed">
                “{t.text}”
              </p>
              <h3 className="font-semibold text-gray-800">{t.name}</h3>
              <p className="text-sm text-gray-500">{t.company}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonial;
