"use client";

import React from "react";
import Image from "next/image";

const Home: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-50 via-white to-blue-100 font-sans">
      {/* Navbar */}
      <header className="flex justify-between items-center px-10 py-6 bg-white shadow-md sticky top-0 z-50">
        <h1 className="text-3xl font-extrabold text-blue-600">MyPortfolio</h1>
        <nav className="hidden md:flex space-x-6 font-medium text-gray-700">
          <a href="#about" className="hover:text-blue-600 transition">
            About
          </a>
          <a href="#projects" className="hover:text-blue-600 transition">
            Projects
          </a>
          <a href="#contact" className="hover:text-blue-600 transition">
            Contact
          </a>
        </nav>
      </header>

      {/* Hero */}
      <section className="flex flex-col md:flex-row items-center justify-between px-10 md:px-20 py-20">
        <div className="max-w-lg text-center md:text-left">
          <h2 className="text-5xl font-extrabold text-gray-800 leading-tight">
            Hi, I’m <span className="text-blue-600">Abdul Basit</span> 👋
          </h2>
          <p className="mt-6 text-lg text-gray-600">
            A passionate developer exploring <b>Next.js 15</b> and <b>Tailwind
            CSS</b>. I love building modern and clean web applications.
          </p>
          <a
            href="#projects"
            className="mt-8 inline-block px-6 py-3 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition"
          >
            View Projects
          </a>
        </div>

        <div className="mt-10 md:mt-0">
          <Image
            src="/abb.jpg" // ✅ keep this in public/
            alt="Portfolio Hero"
            width={400}
            height={400}
            className="rounded-2xl shadow-xl"
            priority
          />
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="px-10 md:px-20 py-16 bg-white">
        <h3 className="text-3xl font-bold text-blue-600 mb-6">About Me</h3>
        <p className="text-gray-700 text-lg leading-relaxed">
          I am a self-taught developer from Pakistan with a background in
          computer science. I enjoy solving real-world problems with technology,
          exploring AI, and creating innovative projects. My focus is on
          building apps that are both functional and visually appealing.
        </p>
      </section>

      {/* Projects */}
      <section id="projects" className="px-10 md:px-20 py-16 bg-gray-50">
        <h3 className="text-3xl font-bold text-blue-600 mb-10">Projects</h3>
        <div className="grid md:grid-cols-3 gap-8">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="p-6 bg-white rounded-xl shadow-md hover:shadow-2xl transition transform hover:-translate-y-1"
            >
              <h4 className="text-xl font-bold text-gray-800">
                Project {item}
              </h4>
              <p className="mt-3 text-gray-600">
                A sample project showcasing my design and development skills
                using Next.js & Tailwind CSS.
              </p>
              <a
                href="#"
                className="mt-4 inline-block text-blue-600 font-semibold hover:underline"
              >
                View Details →
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="px-10 md:px-20 py-16 bg-white">
        <h3 className="text-3xl font-bold text-blue-600 mb-6">Contact</h3>
        <p className="text-gray-700 mb-6">
          Have a project idea or want to collaborate? Feel free to reach out.
        </p>
        <form className="grid gap-4 max-w-md">
          <input
            type="text"
            placeholder="Your Name"
            className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <textarea
            placeholder="Your Message"
            rows={4}
            className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          ></textarea>
          <button
            type="submit"
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-semibold"
          >
            Send Message
          </button>
        </form>
      </section>

      {/* Footer */}
      <footer className="mt-auto py-6 bg-gray-900 text-gray-400 text-center">
        <p>© {new Date().getFullYear()} MyPortfolio. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Home;
