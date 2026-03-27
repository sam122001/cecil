import { useState, useEffect, useMemo, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  CheckCircle,
  Globe,
  Shield,
  Users,
  TrendingUp,
} from "lucide-react";

interface HomeProps {
  onNavigate: (page: string) => void;
}

export default function Home({ onNavigate }: HomeProps) {
  /* -------------------- REFS -------------------- */
  const imageRef = useRef<HTMLImageElement | null>(null);

  /* -------------------- DATA -------------------- */
  const carouselImages = useMemo(
    () => [
      "https://images.pexels.com/photos/934070/pexels-photo-934070.jpeg",
      "https://cdn.pixabay.com/photo/2021/02/02/12/10/women-5973744_1280.jpg",
      "https://images.pexels.com/photos/3965557/pexels-photo-3965557.jpeg",
    ],
    []
  );

  const whyChooseUs = useMemo(
    () => [
      {
        icon: Globe,
        title: "Global Reach",
        text: "Exporting to 50+ countries worldwide with a strong logistics network",
      },
      {
        icon: Shield,
        title: "Certified Quality",
        text: "ISO certified facilities ensuring the highest quality standards",
      },
      {
        icon: Users,
        title: "Skilled Team",
        text: "Over 500 skilled professionals dedicated to excellence",
      },
      {
        icon: TrendingUp,
        title: "Growth Partner",
        text: "Committed to growing with our clients through innovation",
      },
    ],
    []
  );

  const commitmentPoints = useMemo(
    () => [
      "Premium quality fabrics sourced from trusted suppliers",
      "State-of-the-art manufacturing facilities",
      "Sustainable and ethical production practices",
      "On-time delivery and competitive pricing",
    ],
    []
  );

  /* -------------------- CAROUSEL -------------------- */
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % carouselImages.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [carouselImages.length]);

  /* -------------------- SCROLL ANIMATION -------------------- */
  const { scrollYProgress } = useScroll({
    target: imageRef,
    offset: ["0 1", "1 0"],
  });

  const imageX = useTransform(scrollYProgress, [0, 0.5], [100, 0]);
  const imageOpacity = useTransform(scrollYProgress, [0, 0.5], [0, 1]);

  /* -------------------- JSX -------------------- */
  return (
    <div className="min-h-screen">
      {/* HERO CAROUSEL */}
      <section className="relative h-screen overflow-hidden">
        <div className="absolute inset-0">
          {carouselImages.map((img, index) => (
            <motion.div
              key={img}
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${img})` }}
              initial={{ opacity: 0 }}
              animate={{ opacity: index === activeSlide ? 1 : 0 }}
              transition={{ duration: 1 }}
            />
          ))}
          <div className="absolute inset-0 bg-black/50" />
        </div>

        <div className="relative h-full flex items-center justify-center text-center px-4">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="max-w-4xl text-white"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Premium Quality{" "}
              <span className="text-emerald-400">Garment Exports</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-slate-200">
              Precision manufacturing, ethical sourcing, and global delivery
              excellence
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => onNavigate("contact")}
                className="px-8 py-4 bg-emerald-600 rounded-lg font-semibold hover:bg-emerald-700 transition"
              >
                Get in Touch
              </button>
              <button
                onClick={() => onNavigate("about")}
                className="px-8 py-4 bg-white text-slate-900 rounded-lg font-semibold hover:bg-slate-100 transition"
              >
                Learn More
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Why Choose Us</h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Quality, sustainability, and innovation in every product
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChooseUs.map(({ icon: Icon, title, text }) => (
              <motion.div
                key={title}
                className="text-center p-6 rounded-xl hover:shadow-xl transition"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <div className="w-16 h-16 mx-auto bg-emerald-100 rounded-full flex items-center justify-center mb-4">
                  <Icon className="text-emerald-600" size={32} />
                </div>
                <h3 className="text-xl font-semibold mb-2">{title}</h3>
                <p className="text-slate-600">{text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* COMMITMENT */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold mb-6">
              Our Commitment to Excellence
            </h2>
            <p className="text-lg text-slate-600 mb-6">
              Over two decades of delivering world-class garments globally.
            </p>
            <ul className="space-y-4">
              {commitmentPoints.map((text) => (
                <li key={text} className="flex items-start">
                  <CheckCircle className="text-emerald-600 mr-3 mt-1" />
                  <span>{text}</span>
                </li>
              ))}
            </ul>
          </div>

          <motion.img
            ref={imageRef}
            style={{ x: imageX, opacity: imageOpacity }}
            src="https://images.pexels.com/photos/7679550/pexels-photo-7679550.jpeg"
            alt="Factory"
            className="rounded-2xl shadow-2xl w-full h-96 object-cover"
          />
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-emerald-600 text-white text-center">
        <h2 className="text-4xl font-bold mb-6">Ready to Start Your Order?</h2>
        <p className="text-xl mb-8 max-w-2xl mx-auto">
          Contact us today for a customized manufacturing solution.
        </p>
        <button
          onClick={() => onNavigate("contact")}
          className="px-8 py-4 bg-white text-emerald-600 rounded-lg font-semibold inline-flex items-center"
        >
          Contact Us <ArrowRight className="ml-2" />
        </button>
      </section>
    </div>
  );
}
