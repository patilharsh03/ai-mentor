function Hero() {
  return (
    <section
      id="home"
      className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white"
    >
      <div className="max-w-7xl mx-auto px-6 py-28 text-center">

        <h1 className="text-5xl md:text-6xl font-bold mb-6">
          Empowering Students Through AI
        </h1>

        <p className="text-xl max-w-3xl mx-auto mb-8">
          NayePankh AI Mentor helps students discover
          career opportunities, learning paths, and
          future-ready skills using Artificial Intelligence.
        </p>

        <a
          href="#mentor"
          className="bg-white text-blue-600 px-8 py-3 rounded-xl font-semibold"
        >
          Try AI Mentor
        </a>

      </div>
    </section>
  );
}

export default Hero;