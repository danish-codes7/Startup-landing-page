import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import React, { useRef } from "react";

const ExpSection = () => {
  const headingRef = useRef(null);

  const infoRef = useRef(null);

  const paraRef = useRef(null);
  gsap.registerPlugin(ScrollTrigger);

  useGSAP(() => {
    gsap.from(headingRef.current, {
      y: 120,
      opacity: 0,
      stagger: 0.2,
      scrollTrigger: {
        trigger: headingRef.current,
        start: "top 90%",
        end: "top 60%",
        toggleActions: "play none none reverse",
        scrub: true,
      },
    });

    gsap.from(paraRef.current, {
      y: 120,
      opacity: 0,
      stagger: 0.2,
      ease: "power2.out",
      scrollTrigger: {
        trigger: paraRef.current,
        start: "top 110%",
        end: "top 50%",
        toggleActions: "play none none reverse",
        scrub: true,
      },
    });

    gsap.from(infoRef.current, {
      y: 150,
      opacity: 0,
      stagger: 0.2,
      scrollTrigger: {
        trigger: infoRef.current,

        start: "top 130%",
        end: "top 90%",
        toggleActions: "play none none reverse",
        scrub: true,
      },
    });
  }, []);

  return (
    <div className="Exp h-screen w-screen bg-[#F5FAFD] flex items-center justify-end">
      <div className="w-[70%]">
        <div className="h-[50%] pl-10 w-full">
          <div>
            <h1 ref={headingRef} className="text-8xl  font-bold">
              Superior sound <br /> down to a science.
            </h1>
          </div>

          <div ref={paraRef}>
            <p className=" mt-15 pl-10 text-3xl">
              Transformed by the H2 chip, AirPods Max 2 deliver more stunningly
              detailed, high‑fidelity audio. A new high-dynamic-range amplifier
              adds even more headroom used by the custom‑built driver to reveal
              richer bass.
            </p>
          </div>
        </div>

        {/* stats-1 Battery */}
        <div
          ref={infoRef}
          className="flex items-center mt-20 justify-center gap-5"
        >
          <div className="flex flex-col justify-center items-center">
            <i className="ri-battery-fill text-green-500 text-5xl"></i>
            <h1 className="text-4xl">20 H+</h1>
            <p>Battery Life</p>
          </div>
          {/* vertical line */}
          <div className="h-20 w-1 bg-black rounded-full"></div>

          {/* stats-4 Bluetooth */}

          <div className="flex flex-col justify-center items-center">
            <i className="ri-bluetooth-connect-line text-5xl text-blue-500"></i>

            <h1 className="text-4xl"> 5.3 Bluetooth </h1>
            <p> Wireless Technology of the screen and the bold </p>
          </div>

          {/* vertical line */}
          <div className="h-20 w-1 bg-black rounded-full"></div>
          {/* stats-2 Mic */}
          <div className="flex flex-col justify-center items-center">
            <i className="ri-mic-fill text-5xl  text-green-500"></i>
            <h1 className="text-4xl">8 Mic</h1>
            <p> For Active Noise Cancellation</p>
          </div>
          {/* vertical line */}
          <div className="h-20 w-1 bg-black rounded-full"></div>

          {/* stats-3 Sound */}
          <div className="flex flex-col justify-center items-center">
            <i className="ri-volume-up-fill text-5xl text-blue-500"></i>
            <h1 className="text-4xl">Spatial Audio</h1>
            <p>Sound, reimagined in 360°</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExpSection;
