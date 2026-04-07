import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import React, { useRef } from "react";

const FeaturedSection = () => {
  const cardRef = useRef(null);

  const siriRef = useRef(null);

  const imgRef = useRef(null);

  useGSAP(() => {
    gsap.from(cardRef.current, {
      y: 120,
      opacity: 0,
      stagger: 0.2,
      scrollTrigger: {
        trigger: cardRef.current,
        start: "top 60%",
        end: "top 30%",
        toggleActions: "play none none reverse",
        scrub: true,
      },
    });

    gsap.from(imgRef.current, {
      x: 120,
      opacity: 0,
      stagger: 0.2,
      scrollTrigger: {
        trigger: imgRef.current,
        start: "top 60%",
        end: "top 30%",
        toggleActions: "play none none reverse",
        scrub: true,
      },
    });

    gsap.from(siriRef.current, {
      x: 120,
      opacity: 0,
      stagger: 0.2,
      scrollTrigger: {
        trigger: siriRef.current,
        start: "top 90%",
        end: "top 70%",
        toggleActions: "play none none reverse",
        scrub: true,
      },
    });
  }, []);
  return (
    <div className="h-screen w-screen rounded-t-4xl rounded-b-4xl bg-[#D7E6EE] flex ">
      <div
        ref={cardRef}
        className="Cards w-[50%]    h-full flex items-center justify-center px-13"
      >
        <div className="w-[50%]flex flex-col items-center gap-5 justify-evenly">
          <div className="w-70 h-80 rounded-2xl bg-cover bg-top bg-[url(https://www.apple.com/v/airpods-max/k/images/overview/bento/blue/bento_2_airpod_max_blue__f5acfya6r5e2_small_2x.jpg)] ">
            <h1 className="uppercase text-center font-bold text-2xl mt-4">
              digital crown
            </h1>
            <p className="text-center">Press the Digital Crown to play.</p>
          </div>
          <div className="w-70 rounded-2xl h-80 bg-cover bg-[url(https://www.apple.com/v/airpods-max/k/images/overview/bento/blue/bento_3_airpod_max_blue__z6fv5c2qemqa_small_2x.jpg)] ">
            <h1 className="uppercase text-2xl font-bold text-center mt-4">
              mesh headband
            </h1>
            <p className="text-center">
              The canopy spanning the headband and the sound
            </p>
          </div>
        </div>

        <div className="w-[50%] flex flex-col items-center gap-5 justify-evenly">
          <div className="w-70 relative rounded-2xl h-100 bg-center bg-cover bg-[url(https://www.apple.com/v/airpods-max/k/images/overview/bento/blue/bento_4_airpod_max_blue__cfidljp9xd7m_small_2x.jpg)] ">
            <h1 className="uppercase text-2xl font-bold text-center absolute bottom-0 left-[30%]">
              cushions{" "}
            </h1>
          </div>

          <div className="w-70 relative rounded-2xl h-60 bg-cover bg-center bg-[url(https://www.apple.com/v/airpods-max/k/images/overview/bento/blue/bento_5_airpod_max_blue__galot3dk9nyq_large.jpg)]">
            <h1 className="uppercase text-xl whitespace-nowrap font-bold text-center absolute bottom-0 left-[12%]">
              telescoping arms{" "}
            </h1>
          </div>
        </div>
      </div>

      <div className="  w-[50%] flex items-center justify-center">
        <div className="flex flex-col gap-10 items-center justify-center">
          <img
            ref={imgRef}
            className="h-130"
            src="/images/headphone1.2.PNG"
            alt=""
          />

          <div
            ref={siriRef}
            className="w-full flex items-center pl-15 justify-center gap-10"
          >
            <div className="shadow-2xl bg-white shadow-gray-500 p-5 px-10 flex flex-col items-center justify-center gap-3 rounded-full">
              <h1 className="text-4xl font-bold bg-[linear-gradient(108deg,#0894ff,#c959dd_34%,#ff2e54_68%,#ff9004)] bg-clip-text text-transparent">
                Hey Siri
              </h1>
              <p className="text-xl">play some music ?</p>
            </div>

            <div className="w-90 h-30">
              <img
                className="h-full rounded-full  w-full object-cover"
                src="https://www.apple.com/v/airpods-max/k/images/overview/product-stories/battery-magical/battery_detection__dkh147ag158i_large.jpg"
                alt=""
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeaturedSection;
