
import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router"; // corrected import

// Import your project images (adjust paths accordingly)
import hockeyImg from "../assets/hockey1.jpg";
import bikeImg from "../assets/Bike1.jpg";
import archImg from "../assets/arch1.jpg";


const projects = [
  {
    id: "hockey",
    name: "Hockey",
    image: hockeyImg ,
    shortDescription:
     " This project is a modern, responsive e-commerce landing page designed for a hockey equipment retailer. The platform allows clients to browse premium hockey gear—such as sticks, skates, and protective equipment—through a clean and intuitive user interface. ",
  },
  {
    id: "bike",
    name: "BikeRide",
    image: bikeImg,
    shortDescription:
      "A vibrant, mobile-first landing page designed for cycling enthusiasts to book guided bike tours and rent professional road and mountain bikes. The platform emphasizes high-energy visuals and a clean layout to help riders quickly find routes and gear.",
  },
  {
    id: "arch",
    name: "Architecture",
    image: archImg,
    shortDescription:
      "A minimalist, high-end portfolio website for an architecture firm. It showcases large-scale project galleries and floor plans using a modern, grid-based design that mirrors the precision of architectural work.",
  },
  
];

const Projects = () => {
  return (
    <section
      id="projects"
      className="bg-primary text-light font-bricolage py-20 px-6 md:px-20"
    >
      <motion.h2
        className="text-5xl font-extrabold text-secondary mb-16 text-center tracking-wide"
        initial={{ opacity: 0, y: -40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        My Projects
      </motion.h2>

      <div className="grid gap-14 md:grid-cols-3">
        {projects.map(({ id, name, image, shortDescription }, i) => (
          <motion.div
            key={id}
            className="relative rounded-3xl bg-gradient-to-br from-blue-900/70 via-cyan-900/60 to-blue-900/70
              backdrop-blur-md shadow-[0_8px_32px_0_rgba(31,38,135,0.37)] border border-cyan-600/40
              flex flex-col overflow-hidden cursor-pointer"
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 * i }}
            whileHover={{ scale: 1.07, boxShadow: "0 25px 40px rgba(0, 255, 255, 0.35)" }}
          >
            <div className="overflow-hidden rounded-t-3xl">
              <img
                src={image}
                alt={`${name} screenshot`}
                className="w-full h-56 object-cover transition-transform duration-500 hover:scale-110"
              />
            </div>
            <div className="p-6 flex flex-col flex-grow">
              <h3 className="text-3xl font-semibold text-white mb-4 tracking-tight">{name}</h3>
              <p className="text-gray-300 flex-grow leading-relaxed">{shortDescription}</p>
              <Link
                to={`/projects/${id}`}
                className="mt-8 inline-block bg-gradient-to-r from-cyan-700 to-blue-900 text-white font-bold px-6 py-3 rounded-full text-center hover:scale-105 transition-transform duration-300"
              >
                View More 
              </Link>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
