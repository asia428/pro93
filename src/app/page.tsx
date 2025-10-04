import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white font-sans">
      
      {/* Navbar */}
      <header className="flex items-center justify-between px-8 py-4 bg-black/80 fixed top-0 left-0 w-full z-20 shadow-lg">
        <h1 className="text-2xl font-extrabold text-red-500">FitZone</h1>
        <nav className="hidden md:flex space-x-6 font-medium">
          <Link href="/" className="hover:text-red-400">Home</Link>
          <Link href="/programs" className="hover:text-red-400">Programs</Link>
          <Link href="/trainers" className="hover:text-red-400">Trainers</Link>
          <Link href="/contact" className="hover:text-red-400">Contact</Link>
        </nav>
        <button className="px-4 py-2 bg-red-500 text-white rounded-lg font-semibold hover:bg-red-600 transition">
          Join Now
        </button>
      </header>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center text-center">
        <img
          src="https://images.unsplash.com/photo-1558611848-73f7eb4001a1"
          alt="Gym Background"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/70"></div>

        <div className="relative z-10 space-y-6 px-4">
          <h2 className="text-5xl md:text-6xl font-extrabold uppercase">
            Build Your <span className="text-red-500">Strength</span>
          </h2>
          <p className="text-lg max-w-2xl mx-auto text-gray-300">
            Achieve your fitness goals with world-class trainers and modern facilities.
          </p>
          <button className="px-6 py-3 bg-red-500 text-white font-bold rounded-lg hover:bg-red-600 transition">
            Get Started
          </button>
        </div>
      </section>

      {/* Programs Section */}
      <section className="px-8 py-20 bg-black">
        <h3 className="text-3xl font-bold mb-10 text-center text-red-500">Our Programs</h3>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          
          {/* Program 1 */}
          <div className="bg-gray-900 rounded-xl overflow-hidden hover:scale-105 transition shadow-lg">
            <img 
              src="www.jpg" 
              alt="Weight Training" 
              className="w-full h-48 object-cover"
            />
            <div className="p-6 space-y-3">
              <h4 className="text-xl font-bold">Weight Training</h4>
              <p className="text-gray-300">Boost muscle strength with advanced weight lifting techniques.</p>
              <button className="text-red-500 font-semibold hover:underline">Learn More →</button>
            </div>
          </div>

          {/* Program 2 */}
          <div className="bg-gray-900 rounded-xl overflow-hidden hover:scale-105 transition shadow-lg">
            <img 
              src="qqq.jpg" 
              alt="Cardio" 
              className="w-full h-48 object-cover"
            />
            <div className="p-6 space-y-3">
              <h4 className="text-xl font-bold">Cardio & Endurance</h4>
              <p className="text-gray-300">Improve stamina and burn calories with high-intensity cardio.</p>
              <button className="text-red-500 font-semibold hover:underline">Learn More →</button>
            </div>
          </div>

          {/* Program 3 */}
          <div className="bg-gray-900 rounded-xl overflow-hidden hover:scale-105 transition shadow-lg">
            <img 
              src="eee.jfif" 
              alt="Yoga" 
              className="w-full h-48 object-cover"
            />
            <div className="p-6 space-y-3">
              <h4 className="text-xl font-bold">Yoga & Flexibility</h4>
              <p className="text-gray-300">Find balance and flexibility with guided yoga sessions.</p>
              <button className="text-red-500 font-semibold hover:underline">Learn More →</button>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
