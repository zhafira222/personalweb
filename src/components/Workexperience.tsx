"use client";

import React from "react";

const WorkExperience = () => {
  const experiences = [
    {
      year: "2026–2029",
      role: "Junior Web Developer",
      company: "Beiersdorf GmbH",
      desc: "Assisted in building and maintaining corporate websites using React and Node.js. Collaborated closely with senior developers to implement responsive UI components and ensure site performance optimization.",
    },
    {
      year: "2030–2033",
      role: "Fullstack Web Developer",
      company: "BMW Group",
      desc: "Led the development of internal web applications, integrating RESTful APIs and database systems. Improved backend efficiency and developed user-friendly interfaces for data visualization and automation tools.",
    },
    {
      year: "2033–Present",
      role: "Senior Web Developer",
      company: "BASF GmbH",
      desc: "Overseeing full-cycle development for enterprise web systems. Mentoring junior developers, implementing modern frameworks, and ensuring scalability, accessibility, and clean architecture in all projects.",
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-6xl font-bold text-center mb-10 text-gray-800">
          Work Experience
        </h2>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="border-l-4 border-b-fuchsia-600 pl-6 hover:bg-blue-50 rounded-r-xl transition"
            >
              <h3 className="text-xl font-semibold text-gray-800">
                {exp.role}{" "}
                <span className="text-fuchsia-600">— {exp.company}</span>
              </h3>
              <p className="text-sm text-gray-500 mb-2">{exp.year}</p>
              <p className="text-gray-700 text-sm leading-relaxed">{exp.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WorkExperience;
