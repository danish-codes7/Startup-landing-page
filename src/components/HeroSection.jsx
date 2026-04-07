import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import React, { useRef } from "react";

const HeroSection = () => {
  gsap.registerPlugin(ScrollTrigger);

  const logoRef = useRef(null);

  const navRef = useRef(null);

  const leftRef = useRef(null);

  const rightRef = useRef(null);

  const btnRef = useRef(null);

  const imgRef = useRef(null);

  useGSAP(() => {
    const tl = gsap.timeline();

    tl.from(logoRef.current, {
      y: 300,
      x: 650,
      delay: 0.8,
      color: "black",
      scale: 5,
      duration: 1,
      ease: "expo.out",
    });

    tl.from(
      navRef.current,
      {
        x: -300,
        opacity: 0,
        duration: 1.5,
        ease: "expo.out",
        stagger: 0.2,
      },
      "<",
    );

    tl.from(
      imgRef.current,
      {
        x: -900,
        duration: 1,
        ease: "power2.Out",
      },
      "<0.3",
    );

    gsap.to(imgRef.current, {
      xPercent: -90,
      y: 780,
      scale: 1.1,
      ease: "none",
      scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "+=90%",
        scrub: 0.4,
      },
    });

    tl.from(
      leftRef.current.children,
      {
        y: 200,
        opacity: 0,
        duration: 0.8,
        ease: "power2.Out",
        stagger: 0.2,
      },
      "<0.5",
    );

    tl.from(
      rightRef.current.children,
      {
        y: 200,
        opacity: 0,
        duration: 0.8,
        ease: "power2.Out",
        stagger: 0.2,
      },
      "<0.5",
    );

    tl.from(
      btnRef.current,
      {
        opacity: 0,
        duration: 1,
        ease: "expo.out",
      },
      "<1.2",
    );
  }, []);

  return (
    <div className="hero h-screen w-screen relative rounded-b-4xl bg-[#D7E6EE] ">
      {/* navbar container */}

      <div className="navbar w-full pt-5 flex items-center justify-between px-10">
        {/* apple-logo div */}
        <div ref={logoRef} className="logo">
          <i className="ri-apple-fill cursor-pointer text-gray-400 text-2xl"></i>
        </div>

        {/* nav-links */}
        <div ref={navRef} className="nav-links flex items-center gap-10">
          <ul className="flex items-center text-gray-500 gap-8 pl-35">
            <li>
              <a href="#">Home</a>
            </li>
            <li>
              <a href="#">Collections</a>
            </li>
            <li>
              <a href="#">Accessories</a>
            </li>
            <li>
              <a href="#">Service</a>
            </li>
          </ul>
          {/* CTA & buttons */}
          <i className="ri-search-line cursor-pointer  text-gray-400 text-2xl"></i>
          <i className="ri-shopping-bag-4-fill cursor-pointer  text-gray-400 text-2xl"></i>
          <button className="p-3 rounded-full cursor-pointer hover:scale-115 transition-all duration-300 bg-black text-white">
            Contact Us
          </button>
        </div>
      </div>

      {/* hero section container */}
      <div className="hero-section  w-full flex items-center">
        {/* left-side content */}
        <div ref={leftRef} className="left-side mt-20 leading-22  w-[50%]">
          <h1 className="text-[220px]  tracking-wide font-bold text-[#ebfaff]">
            Air
          </h1>{" "}
          <br />
          <h1 className="text-[220px]  tracking-wide font-bold text-[#ebfaff]">
            Pods
          </h1>{" "}
          <br />
          <h1 className="text-[220px]  tracking-wide font-bold text-[#ebfaff]">
            Max
          </h1>
        </div>

        {/* headphone-image */}
        <div>
          <img
            ref={imgRef}
            className="absolute top-[12%] left-[30%] h-150"
            src="/images/headphone.PNG"
            alt=""
          />
        </div>

        {/* right-side content */}
        <div className="flex flex-col items-center">
          <div ref={rightRef} className="right-side ml-110 px-5 mt-30  w-[50%]">
            <h1 className="text-5xl">Air Pods Max </h1>
            <h1 className=" font-bold text-7xl mt-2">Listening. Remastered.</h1>
            <p className="mt-5 text-gray-500 text-lg">
              AirPods Max Up to 20 hours of listening time on a single charge
              with Active Noise Cancellation enabled12 AirPods Max with Smart
              Case Storage in the Smart Case.
            </p>
          </div>

          {/* buy Now button & Price */}
          <div
            ref={btnRef}
            className="flex items-center ml-100 mt-10 w-60 bg-white px-3 py-3  rounded-full  justify-center gap-3"
          >
            <p className="text-xl">₹67900.00*</p>
            <button className="  px-7 py-2 rounded-full cursor-pointer hover:scale-115 transition-all duration-300 bg-blue-600 text-white">
              Buy
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
