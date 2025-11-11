"use client";

function Aboutme() {
  return (
    <section id="about" className="bg-white py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left side - Text */}
          <div className="flex flex-col justify-center space-y-6">
            <h2 className="text-5xl md:text-6xl font-bold text-fuchsia-600">
              About Me
            </h2>

            <p className="text-lg md:text-xl font-medium text-gray-800 leading-relaxed">
              A Master’s degree graduate in Communication and a Purwadhika
              Fullstack Web Developer Bootcamp alumnus with over 5 years of
              experience as a fullstack web developer and 8 years in digital
              marketing. Passionate about technology, I combine creative
              storytelling with technical expertise to build impactful digital
              solutions.
            </p>

            <p className="text-lg md:text-xl text-fuchsia-600 font-bold">
              Communicative. Disciplined. Adaptive.
            </p>
          </div>

          {/* Right side - Image */}
          <div className="flex justify-center">
            <img
              src="/photoprofile2.png"
              alt="photo"
              className="rounded-2xl shadow-md max-w-sm md:max-w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Aboutme;
