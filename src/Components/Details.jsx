import React from "react";
import { useParams, Link } from "react-router"; // ✅ Correct import
import bike1 from "../assets/Bike1.jpg";
import bike2 from "../assets/Bike2.jpg";
import bike3 from "../assets/Bike3.jpg";

import arch1 from "../assets/p-2p-1.png";
import arch2 from "../assets/p-2p-2.png";
import arch3 from "../assets/p-2p-3.png";


import hockey1 from "../assets/hockey1.jpg";
import hockey2 from "../assets/hockey2.jpg";
import hockey3 from "../assets/hockey3.jpg";


const projectsDetails = {
  hockey: {
    name: "Hockey",
    images: [
      hockey1,
      hockey2,
      hockey3
    ],
    techStack: [
      "HTML5",
      "Tailwind CSS",
      "DaisyUI",
      "CSS3"
    ],
    description:
      "This project is a modern, responsive e-commerce landing page designed for a hockey equipment retailer. The platform allows clients to browse premium hockey gear—such as sticks, skates, and protective equipment—through a clean and intuitive user interface. The project focuses on high-quality product visualization and a seamless shopping to checkout user flow, ensuring hockey enthusiasts can easily find and purchase the tools they need to improve their game.",
    liveLink: "https://mishu-hockey.netlify.app/ ",
    githubClient: "https://github.com/Mishu78/B9A3-Hockeys-practice/tree/main",
    
    challenges:
      "I focused on balancing high-quality product images with fast performance while maintaining a consistent design across devices. By using daisyUI components and Tailwind’s grid system, I simplified complex layouts and kept the code clean.",
    improvements:
      "I plan to convert this into a full-stack application with React, adding a real-time shopping cart and secure payments. Future updates will also include a search filter and custom team-colored themes."
  },
  bike: {
    name: "Bike Ride",
    images: [
      bike1,bike2,bike3
    ],
    techStack: ["HTML5",
    "Tailwind CSS",
    "DaisyUI",
    "CSS3"],
    description:
      "A vibrant, mobile-first landing page designed for cycling enthusiasts to book guided bike tours and rent professional road and mountain bikes. The platform emphasizes high-energy visuals and a clean layout to help riders quickly find routes and gear.",
    liveLink: "https://mishu-biker-zone.netlify.app/",
    githubClient: "https://github.com/Mishu78/biker-zone-resources-practice/tree/main",
    challenges:
      "The main challenge was creating a dynamic-looking layout that stays organized across different screen sizes. I solved this by using Tailwind’s flexbox and grid utilities alongside daisyUI’s responsive components to ensure the Ride Packages look great on both phones and desktops.",
    improvements:
      "I plan to integrate the Google Maps API to show live ride routes and elevation profiles. Future updates will also include a user dashboard built with React to track personal riding stats and previous rental history.",
  },
  arch: {
    name: "Architecture",
    images: [
      arch1,arch2,arch3
      
    ],
    techStack: [
      "HTML5",
    "Tailwind CSS",
    "DaisyUI",
    "CSS3"
    ],
    description:
      "A minimalist, high-end portfolio website for an architecture firm. It showcases large-scale project galleries and floor plans using a modern, grid-based design that mirrors the precision of architectural work.",
    liveLink: "https://mishu-g3-architecture.netlify.app/",
    githubClient: "https://github.com/Mishu78/g3-architects-resources-practice/tree/main",
    challenges:
      "The primary challenge was displaying heavy architectural renders without sacrificing page speed. I addressed this by optimizing image loading and using Tailwind’s aspect-ratio utilities to ensure the design stayed consistent across all screen sizes.",
    improvements:
      "plan to add 3D model viewing using Three.js so clients can interact with building designs in their browser. Future updates will also include a Dark Mode toggle to highlight different lighting styles in architectural photography.",
  },
 
  

};

const Details = () => {
  const { id } = useParams();
  const project = projectsDetails[id];

  if (!project) {
    return (
      <div className="text-center p-16 bg-primary text-light">
        <h2 className="text-3xl font-bold text-secondary mb-4">
          Project Not Found
        </h2>
        <Link
          to="/"
          className="text-cyan-400 underline hover:text-cyan-600"
        >
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <section className="bg-primary py-20">
      <div className="bg-[#1E1E2F] text-white rounded-3xl shadow-xl py-16 px-6 md:px-20 max-w-5xl mx-auto">
        {/* Title */}
        <h1 className="text-4xl font-bold text-cyan-400 mb-6">{project.name}</h1>

        {/* Image Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {project.images.map((src, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-xl shadow-lg hover:scale-105 transition-transform duration-300"
            >
              <img
                src={src}
                alt={`${project.name} screenshot ${index + 1}`}
                className="w-full h-56 object-cover"
              />
            </div>
          ))}
        </div>

        {/* Description */}
        <p className="mb-8 text-lg leading-relaxed text-gray-300">
          {project.description}
        </p>

        {/* Tech Stack */}
        <h3 className="text-2xl font-semibold mb-2 text-cyan-300">Technology Stack</h3>
        <ul className="list-disc list-inside mb-8 text-gray-300">
          {project.techStack.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>

        {/* Links */}
        <div className="mb-8 flex flex-wrap gap-4">
          <a
            href={project.liveLink}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-cyan-700 hover:bg-cyan-800 px-6 py-3 rounded-full font-semibold shadow-lg"
          >
            Live Project
          </a>
          <a
            href={project.githubClient}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-blue-700 hover:bg-blue-800 px-6 py-3 rounded-full font-semibold shadow-lg"
          >
            GitHub (Client)
          </a>
        </div>

        {/* Challenges */}
        <h3 className="text-2xl font-semibold mb-2 text-cyan-300">Challenges Faced</h3>
        <p className="mb-8 text-gray-300">{project.challenges}</p>

        {/* Improvements */}
        <h3 className="text-2xl font-semibold mb-2 text-cyan-300">
          Potential Improvements & Future Plans
        </h3>
        <p className="text-gray-300">{project.improvements}</p>

        {/* Back Button */}
        <Link
          to="/"
          className="inline-block mt-12 text-cyan-400 underline hover:text-cyan-600"
        >
          ← Back to Home
        </Link>
      </div>
    </section>
  );
};

export default Details;
