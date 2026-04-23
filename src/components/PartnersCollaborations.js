import React from "react";
import { motion } from "framer-motion";

const partners = [
  {
    name: "UNICEF",
    logo: "/images/unicef-logo.png",
    url: "https://www.unicef.org/",
  },
  {
    name: "Ghana Health Service",
    logo: "/images/ghs-logo.png",
    url: "https://ghanahealthservice.org/",
  },
  {
    name: "World Vision",
    logo: "/images/worldvision-logo.png",
    url: "https://www.worldvision.org/",
  },
  {
    name: "Ministry of Education",
    logo: "/images/education-logo.png",
    url: "https://moe.gov.gh/",
  },
];

const PartnersCollaborations = () => {
  return (
    <section id="partners" className="bg-[#0a0a0a] text-white py-24 px-6 md:px-20">
      <div className="max-w-7xl mx-auto text-center mb-16">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-playfair text-[#d4af37]"
        >
          Partners & Collaborations
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-gray-400 mt-4 max-w-2xl mx-auto"
        >
          Working together with global and local organizations to drive progress,
          empower communities, and build a better future.
        </motion.p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-10 max-w-6xl mx-auto items-center">
        {partners.map((partner, index) => (
          <motion.a
            key={index}
            href={partner.url}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: index * 0.2 }}
            viewport={{ once: true }}
            className="bg-[#111] p-6 rounded-2xl shadow-md hover:shadow-[#d4af37]/20 flex items-center justify-center transition-all duration-300"
          >
            <img
              src={partner.logo}
              alt={partner.name}
              className="w-28 md:w-32 object-contain grayscale hover:grayscale-0 transition-all duration-300"
            />
          </motion.a>
        ))}
      </div>
    </section>
  );
};

export default PartnersCollaborations;
