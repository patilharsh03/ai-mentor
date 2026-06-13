function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        <h1 className="text-2xl font-bold text-blue-600">
          NayePankh AI
        </h1>

        <div className="hidden md:flex gap-8">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#mentor">AI Mentor</a>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;