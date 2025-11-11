"use client";

import Image from "next/image";
import React from "react";

const Portofolio = () => {
  const items = [
    {
      src: "/gambarporto1.png",
      title: "Company Profile Website",
      desc: "Company profile website that combine function and appealing design led to increased brand awareness.",
    },
    {
      src: "/gambarporto2.png",
      title: "E-Commerce",
      desc: "E-commerce website that combine seamless experience and clean design led to increased more than 3x sales.",
    },
    {
      src: "/gambarporto3.png",
      title: "Analytics Dashboard",
      desc: "Analytics dashboard website that combine real time function and detail oriented feature led to better decision & performance.",
    },
  ];

  return (
    <section id="portfolio" className="py-16">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-6xl font-bold text-center mb-10">My Portofolio</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition duration-300"
            >
              <Image
                src={item.src}
                alt={item.title}
                width={400}
                height={250}
                className="w-full h-56 object-cover"
              />
              <div className="p-4">
                <h3 className="text-lg font-semibold mb-2 text-gray-800">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm mb-4">{item.desc}</p>
                <button className="w-full bg-fuchsia-600 text-white py-2 rounded-lg hover:bg-fuchsia-600 transition">
                  Learn More
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portofolio;
