import { useState } from "react";

/* ================= APP (DARK MODE ONLY) ================= */
export default function App() {
  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100">
      <Navbar />
      <Hero />
      <Companies />
      <About />
      <Work />
      <Testimonials />
      <Footer />
    </div>
  );
}

/* ================= NAVBAR ================= */
function Navbar() {
  return (
    <nav className="flex justify-between items-center px-4 sm:px-6 lg:px-12 py-4 sticky top-0 z-50 backdrop-blur bg-neutral-950/80 border-b border-neutral-800">
      <h1 className="font-bold text-lg sm:text-xl">
  <a href="/" className="inline-block">
    <img
      src="/assets/1-Main Logo.png"
      alt="Logo"
      className="h-8 sm:h-10 transition-transform duration-300 hover:scale-110 active:scale-95 cursor-pointer"
    />
  </a>
</h1>

      <div className="flex items-center gap-4 sm:gap-6 text-sm sm:text-base">
        <a href="#about" className="text-neutral-300 hover:text-orange-400 transition">
          About
        </a>
        <a href="#work" className="text-neutral-300 hover:text-orange-400 transition">
          Work
        </a>
      </div>
    </nav>
  );
}

/* ================= HERO ================= */
function Hero() {
  return (
    <section className="min-h-[90vh] flex items-center justify-center text-center px-4">
      <div className="space-y-6 max-w-2xl">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-orange-400 to-pink-500 bg-clip-text text-transparent">
          Hey, I’m Robert Fox
        </h2>

        <h1 className="text-4xl sm:text-5xl font-extrabold text-neutral-200">
          Freelance UI Designer & Web Developer
        </h1>

        <p className="text-neutral-400">
          I help businesses grow by crafting amazing web experiences.
        </p>

        <a
          href="#work"
          className="inline-block px-6 sm:px-8 py-3 sm:py-4 rounded-full text-white bg-gradient-to-r from-orange-500 to-pink-500 shadow-lg hover:opacity-90 transition"
        >
          See my work ↓
        </a>
      </div>
    </section>
  );
}

/* ================= COMPANIES ================= */
function Companies() {
  return (
    <section className="bg-neutral-900 py-12 sm:py-16 text-center px-4">
      <p className="font-semibold mb-8 text-neutral-400">
        I had the pleasure of working with these companies
      </p>

      <div className="flex justify-center gap-8 sm:gap-12 flex-wrap items-center opacity-80">
        <img src="/assets/2-Amazon Logo.png" className="h-8 sm:h-10" />
        <img src="/assets/3-Adobe.png" className="h-8 sm:h-10" />
        <img src="/assets/4-Apple.png" className="h-8 sm:h-10" />
        <img src="/assets/5-Github.png" className="h-8 sm:h-10" />
        <img src="/assets/6-microsoft.png" className="h-8 sm:h-10" />
      </div>
    </section>
  );
}

/* ================= ABOUT ================= */
function About() {
  return (
    <section id="about" className="py-16 sm:py-20 max-w-6xl mx-auto px-4 sm:px-6">
      <h2 className="text-4xl sm:text-5xl font-bold mb-6 text-white">I’m Robert Fox.</h2>

      <p className="text-neutral-400 max-w-3xl">
        I help businesses all around the world by designing and coding websites
        and mobile apps.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-10">
        <img src="/assets/16-About-Me-1.png" className="rounded-2xl" />
        <img src="/assets/16-About-Me-2.png" className="rounded-2xl" />
        <img src="/assets/16-About-Me-3.png" className="rounded-2xl" />
      </div>
    </section>
  );
}

/* ================= WORK ================= */
function Work() {
  return (
    <section id="work" className="py-16 sm:py-20 text-center overflow-hidden">
      <h2 className="text-4xl sm:text-5xl font-bold text-white">My Work</h2>
      <p className="text-neutral-400 mt-3">
        Website & app design projects
      </p>

      {/* Marquee Wrapper */}
      <div className="relative mt-12 overflow-hidden">
        <div className="flex gap-6 animate-marquee w-max">
          {[1, 2, 3, 4, 5, 6, 1, 2, 3, 4, 5, 6].map((i, index) => (
            <img
              key={index}
              src={`/assets/14-${i}-Display-Pic.jpg`}
              className="h-[220px] sm:h-[260px] lg:h-[300px] rounded-2xl shadow-xl"
              alt="work"
            />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================= TESTIMONIALS ================= */
function Testimonials() {
  return (
    <section className="bg-neutral-900 py-16 sm:py-20 flex justify-center gap-6 sm:gap-10 flex-wrap px-4">
      <TestCard name="James Wittings" role="Amazon" />
      <TestCard name="Sandra Marks" role="GitHub" />
    </section>
  );
}

function TestCard({ name, role }) {
  return (
    <div className="bg-neutral-950 p-6 sm:p-8 max-w-md shadow-xl border border-neutral-800 rounded-2xl text-center">
      <p className="font-medium text-neutral-300">
        “Working with Robert has been an absolute pleasure.”
      </p>
      <h4 className="mt-4 font-bold text-white">{name}</h4>
      <p className="text-sm text-neutral-400">{role}</p>
    </div>
  );
}

/* ================= FOOTER ================= */
function Footer() {
  return (
    <footer className="border-t border-neutral-800 py-6 flex flex-col md:flex-row justify-between items-center px-4 sm:px-6 gap-4">
      <p className="text-neutral-500 text-sm">
        © Copyright Robert Fox 2024
      </p>

      <p className="font-bold bg-gradient-to-r from-orange-400 to-pink-500 bg-clip-text text-transparent">
        hello@robertfox.design
      </p>
    </footer>
  );
}
