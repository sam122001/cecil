import { Award, Target, Eye, Heart } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function About() {
  // Image animations
  const imageRef1 = useRef(null);
  const imageRef2 = useRef(null);

  const { scrollYProgress: img1Progress } = useScroll({
    target: imageRef1,
    offset: ["0 1", "1 0"],
  });

  const { scrollYProgress: img2Progress } = useScroll({
    target: imageRef2,
    offset: ["0 1", "1 0"],
  });

  const img1X = useTransform(img1Progress, [0, 0.5], [-100, 0]);
  const img1Opacity = useTransform(img1Progress, [0, 0.5], [0, 1]);

  const img2X = useTransform(img2Progress, [0, 0.5], [100, 0]);
  const img2Opacity = useTransform(img2Progress, [0, 0.5], [0, 1]);

  return (
    <div className="min-h-screen pt-16">
      {/* HERO SECTION */}
      <section className="py-20 bg-gradient-to-br from-slate-50 to-emerald-50">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
        >
          <h1 className="text-5xl font-bold text-slate-900 mb-6">About Us</h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Building a legacy of quality, trust, and excellence in the garment
            export industry
          </p>
        </motion.div>
      </section>

      {/* OUR STORY */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Scroll Animated Image */}
            <motion.div
              ref={imageRef1}
              style={{ x: img1X, opacity: img1Opacity }}
              className="relative h-96 rounded-2xl overflow-hidden shadow-2xl"
            >
              <img
                src="https://images.pexels.com/photos/7679652/pexels-photo-7679652.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Our team"
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Text */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-slate-900 mb-6">
                Our Story
              </h2>
              <p className="text-lg text-slate-600 mb-4">
                Founded in 2000, Cecil Exports has grown from a small local
                manufacturer to a leading international exporter of premium
                garments. Our journey has been marked by continuous innovation,
                unwavering commitment to quality, and a deep respect for our
                people and the environment.
              </p>
              <p className="text-lg text-slate-600 mb-4">
                Today, we operate state-of-the-art facilities spanning over
                100,000 square feet, employing more than 500 skilled
                professionals. We serve clients across North America, Europe,
                Asia, and Australia, delivering millions of garments annually.
              </p>
              <p className="text-lg text-slate-600">
                Our success is built on strong relationships with our clients,
                suppliers, and employees. We believe in creating value for all
                stakeholders while maintaining the highest standards of ethics
                and sustainability.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* MISSION / VISION / VALUES */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Target,
                title: "Our Mission",
                text: "To deliver world-class garment solutions that exceed customer expectations while maintaining sustainable practices and fostering a culture of continuous improvement and innovation.",
              },
              {
                icon: Eye,
                title: "Our Vision",
                text: "To be recognized globally as the most trusted and innovative garment exporter, setting industry benchmarks for quality, sustainability, and customer service excellence.",
              },
              {
                icon: Heart,
                title: "Our Values",
                text: "Integrity, quality, sustainability, innovation, and respect for people are at the core of everything we do. We are committed to ethical business practices and social responsibility.",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-xl shadow-lg"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-100 rounded-full mb-6">
                  <item.icon className="text-emerald-600" size={32} />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">
                  {item.title}
                </h3>
                <p className="text-slate-600 leading-relaxed">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* COMPANY DETAILS - COMPACT FACILITY STYLE */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-slate-900 mb-12">
            Our Capabilities
          </h2>

          {[
            {
              title: "Sewing",
              text: "We bridge mass production and boutique craftsmanship. With a monthly capacity of 30,000 pieces, we deliver large-scale orders without compromising quality. Every garment is handled with care, ensuring flawless results that elevate your brand—whether for complex designs or everyday staples.",
              img: "https://images.pexels.com/photos/4484078/pexels-photo-4484078.jpeg?auto=compress&cs=tinysrgb&w=800",
            },
            {
              title: "cutting",
              text: "The cutting department is the backbone of our high-volume production, built for scale and precision. With 10 tonnes of fabric storage and a monthly capacity of 30,000 pieces, our skilled team ensures accurate cutting, minimal waste, and superior garment fit across all fabric types.",
              img: "https://images.pexels.com/photos/3183186/pexels-photo-3183186.jpeg?auto=compress&cs=tinysrgb&w=800",
            },
            {
              title: "Ironing and Packing",
              text: "The Ironing and Packing Department is the final quality checkpoint before shipment. Each garment is expertly ironed, folded, and inspected twice—before and after packing—by internal teams, then verified by external or client quality audits. This layered process ensures flawless presentation and market-ready products.",
              img: "https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=800",
            },
            {
              title: "Process & Quality",
              text: "Our Quality Control Department ensures strict compliance with buyer standards through a rigorous three-point checking system applied at every production stage, enabling continuous monitoring and immediate correction for consistent end-to-end quality.",
              img: "https://images.pexels.com/photos/5483072/pexels-photo-5483072.jpeg?auto=compress&cs=tinysrgb&w=800",
            },
            {
              title: "Products",
              text: "We manufacture ladies tops, dresses, nightwear, girls' dresses, hospital uniforms, school uniforms, men's shirts, shorts and boxers.",
              img: "https://images.pexels.com/photos/3735648/pexels-photo-3735648.jpeg?auto=compress&cs=tinysrgb&w=800",
            },
            {
              title: "Design & Development",
              text: "We assist customers with fits and design. Multiple fabrication choices, accessories, and packaging options such as flat pack, boxed pack, hanging garments.",
              img: "https://images.pexels.com/photos/3965545/pexels-photo-3965545.jpeg?auto=compress&cs=tinysrgb&w=800",
            },
            {
              title: "ERP (Enterprise Resource Planning)",
              text: "Our operations run on ERP systems designed to reduce material wastage and increase production efficiency.",
              img: "https://images.pexels.com/photos/3183186/pexels-photo-3183186.jpeg?auto=compress&cs=tinysrgb&w=800",
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
              className={`flex flex-col lg:flex-row items-center gap-6 mb-12 ${
                i % 2 === 1 ? "lg:flex-row-reverse" : ""
              }`}
            >
              {/* IMAGE */}
              <div className="w-full lg:w-5/12 rounded-xl overflow-hidden shadow-lg">
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-56 object-cover"
                />
              </div>

              {/* TEXT CARD */}
              <div className="w-full lg:w-7/12 bg-white shadow-md p-6 rounded-xl">
                <h3 className="text-2xl font-bold text-slate-900 mb-3">
                  {item.title}
                </h3>
                <p className="text-slate-700 whitespace-pre-line leading-relaxed text-base">
                  {item.text}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ACHIEVEMENTS */}
      <section className="py-20 bg-white">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-12"
        >
          <h2 className="text-4xl font-bold text-slate-900 mb-6">
            Our Achievements
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Milestones that reflect our commitment to excellence
          </p>
        </motion.div>

        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { value: "20+", label: "Years Experience" },
            { value: "50+", label: "Countries Served" },
            { value: "500+", label: "Skilled Employees" },
            { value: "10M+", label: "Garments Annually" },
          ].map((item) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="text-5xl font-bold text-emerald-600 mb-2">
                {item.value}
              </div>
              <div className="text-slate-600 font-medium">{item.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* INDUSTRY RECOGNITION */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left text */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold mb-6">Industry Recognition</h2>
              <p className="text-lg text-slate-300 mb-8">
                Our commitment to excellence has been recognized by industry
                leaders and international organizations. We take pride in our
                certifications and awards that validate our dedication to
                quality and sustainability.
              </p>

              <div className="grid grid-cols-2 gap-6">
                {[
                  { title: "Best Exporter Award", year: "2023" },
                  { title: "Quality Excellence", year: "2022" },
                  { title: "Sustainability Leader", year: "2021" },
                  { title: "Innovation Award", year: "2020" },
                ].map((item) => (
                  <div key={item.title} className="flex items-start">
                    <Award
                      className="text-emerald-400 mr-3 flex-shrink-0 mt-1"
                      size={24}
                    />
                    <div>
                      <div className="font-semibold mb-1">{item.title}</div>
                      <div className="text-sm text-slate-400">{item.year}</div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Scroll Animated Image */}
            <motion.div
              ref={imageRef2}
              style={{ x: img2X, opacity: img2Opacity }}
              className="relative h-96 rounded-2xl overflow-hidden shadow-2xl"
            >
              <img
                src="https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Awards and recognition"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
