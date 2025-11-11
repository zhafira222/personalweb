function Jumbotron() {
  return (
    <div className="bg-fuchsia-50">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 py-8 md:py-24 gap-12">
          {/* left */}
          <div className="flex flex-col justify-center space-y-4">
            <p className="text-xl font-bold">Hallo, I am Hanan - Fullstack Web Developer!</p>

            <h1 className="text-4xl md:text-6xl font-bold">
              Turning ideas into <span className="text-fuchsia-400">Powerful</span>{" "}
              Digital Experiences
            </h1>

            <p className="text-lg md:text-xl">
              Code. Create. Deliver.
            </p>

            <button className="border px-8 py-4 bg-fuchsia-600 text-white rounded-lg w-fit">
              Get In Touch
            </button>
          </div>

          {/* right */}
          <div>
            <img src="/thumbnail.png" alt="thumbnail" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Jumbotron;