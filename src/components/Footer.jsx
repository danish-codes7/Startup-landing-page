import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import React, { useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

const Footer = () => {
  const footerRef = useRef(null);

  useGSAP(
    () => {
      const sections = gsap.utils.toArray(".footer-section");

      gsap.from(".footer-title", {
        y: 30,
        opacity: 0,
        duration: 0.6,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".footer-title",
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });

      sections.forEach((section) => {
        gsap.from(section.children, {
          y: 25,
          opacity: 0,
          stagger: 0.08,
          duration: 0.5,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        });
      });
    },
    { scope: footerRef },
  );

  return (
    <footer
      ref={footerRef}
      className="bg-white h-screen w-screen py-20 rounded-t-4xl text-gray-800 px-6 md:px-20"
    >
      <div className="mt-25">
        <h2 className="footer-title text-3xl md:text-5xl lg:text-6xl font-bold">
          AirPods
        </h2>

        <div className="mt-12 grid gap-10 md:grid-cols-3 max-w-5xl">
          {/* Explore */}
          <div className="footer-section space-y-3">
            <p className="text-gray-400 font-medium">Explore AirPods</p>
            <ul className="space-y-2 text-3xl font-medium">
              <li>Explore All AirPods</li>
              <li>AirPods 4</li>
              <li>AirPods Pro 3</li>
              <li>AirPods Max 2</li>
            </ul>
          </div>

          {/* Shop */}
          <div className="footer-section space-y-3">
            <p className="text-gray-400 font-medium">Shop AirPods</p>
            <ul className="space-y-2 font-medium">
              <li>Shop AirPods</li>
              <li>AirPods Accessories</li>
            </ul>
          </div>

          {/* More */}
          <div className="footer-section space-y-3">
            <p className="text-gray-400 font-medium">More from AirPods</p>
            <ul className="space-y-2 font-medium">
              <li>AirPods Support</li>
              <li>AppleCare</li>
              <li>Apple Music</li>
              <li>Apple Fitness+</li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
