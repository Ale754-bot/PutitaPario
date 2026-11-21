import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";

const BannerPerfumesHombre = () => {
  const controls = useAnimation();
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.15,
  });

  useEffect(() => {
    if (inView) {
      controls.start("visible");
    }
  }, [inView, controls]);

  const containerVariants = {
    hidden: { opacity: 0, y: 18, scale: 0.99 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.55,
        ease: "easeOut",
      },
    },
  };

  return (
    <motion.section
      ref={ref}
      initial="hidden"
      animate={controls}
      variants={containerVariants}
      className="my-14"
    >
      <div
        className="
          group relative overflow-hidden
          border border-white/10
          bg-black
          shadow-[0_0_35px_rgba(185,28,28,0.16)]
          transition-all duration-500 ease-out
          hover:border-red-700/50
          hover:shadow-[0_0_45px_rgba(185,28,28,0.32)]
        "
      >
        <Link to="/productos" className="relative block overflow-hidden">
          <img
            src="/DESCUENTAZO.png"
            alt="Perfumes de Hombre"
            className="
              w-full object-cover
              transition-all duration-700 ease-out
              group-hover:scale-[1.02]
              group-hover:brightness-110
            "
          />

          {/* Reflejo diagonal sutil al pasar el cursor */}
          <span
            aria-hidden="true"
            className="
              pointer-events-none absolute inset-y-0 -left-full z-10 w-1/3
              -skew-x-12 bg-gradient-to-r from-transparent via-white/15 to-transparent
              transition-all duration-1000 ease-out
              group-hover:left-[125%]
            "
          />
        </Link>
      </div>
    </motion.section>
  );
};

export default BannerPerfumesHombre;