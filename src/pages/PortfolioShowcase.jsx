import React from "react";
import { motion } from "framer-motion";

const PortfolioShowcase = () => {
  const ventures = [
    {
      name: "Ice Chest Water",
      description:
        "A premium bottled water brand known for its purity, sustainability, and refined taste — redefining hydration with elegance.",
      image: "/images/icechest.jpg",
      url: "https://icechestwater.com",
    },
    {
      name: "Solonet Properties",
      description:
        "A real estate development company crafting luxurious and smart living spaces that blend innovation with comfort.",
      image: "/images/solonet-properties.jpg",
      url: "https://solonetproperties.com",
    },
    {
      name: "Global Timber Limited",
      description:
        "A timber company that exports timber worldwide, committed to sustainable forestry and quality products.",
      image: "/images/global-timber.jpg",
      url: "https://globaltimber.com",
    },
  ];

  const impacts = [
    {
      title: "Education for All Initiative",
      description:
        "Building modern schools in underserved communities to provide access to quality education for children across Ghana.",
      image: "/images/schools.jpg",
    },
    {
      title: "Community Health Projects",
      description:
        "Construction and support of hospitals and clinics aimed at improving healthcare access and wellbeing.",
      image: "/images/hospitals.jpg",
    },
    {
      title: "Philanthropy & Donations",
      description:
        "Regular donations to orphanages, churches, and community groups — uplifting lives and supporting sustainable growth.",
      image: "/images/donations.jpg",
    },
  ];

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

  return (
    <section id="portfolio" className="bg-[#0a0a0a] text-white py-24 px-6 md:px-20 space-y-32">
      {/* ==================== BUSINESS VENTURES ==================== */}
      <div id="ventures">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-playfair text-[#d4af37]"
          >
            Business Ventures
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            viewport={{ once: true }}
            className="text-gray-400 mt-4 max-w-2xl mx-auto"
          >
            A portfolio of excellence — where vision meets innovation.  
            Discover the brands shaping industries under Kwame O. Sarfo’s leadership.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-10 max-w-7xl mx-auto">
          {ventures.map((venture, index) => (
            <motion.a
              key={index}
              href={venture.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-[#111] rounded-2xl overflow-hidden shadow-lg hover:shadow-[#d4af37]/20 transition-all duration-300 block"
            >
              <div className="h-60 w-full overflow-hidden">
                <img
                  src={venture.image}
                  alt={venture.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 text-left">
                <h3 className="text-2xl font-playfair text-[#d4af37] mb-3 hover:underline">
                  {venture.name}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {venture.description}
                </p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>

      {/* ==================== LEADERSHIP & IMPACT ==================== */}
      <div id="impact">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-playfair text-[#d4af37]"
          >
            Leadership & Impact
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            viewport={{ once: true }}
            className="text-gray-400 mt-4 max-w-2xl mx-auto"
          >
            Beyond business — a legacy of compassion and empowerment through
            education, healthcare, and community development.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-10 max-w-7xl mx-auto">
          {impacts.map((impact, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-[#111] rounded-2xl overflow-hidden shadow-lg hover:shadow-[#d4af37]/20 transition-all duration-300"
            >
              <div className="h-60 w-full overflow-hidden">
                <img
                  src={impact.image}
                  alt={impact.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 text-left">
                <h3 className="text-2xl font-playfair text-[#d4af37] mb-3">
                  {impact.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {impact.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ==================== PARTNERS & COLLABORATIONS ==================== */}
      <div id="partners">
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
      </div>
    </section>
  );
};

export default PortfolioShowcase;
