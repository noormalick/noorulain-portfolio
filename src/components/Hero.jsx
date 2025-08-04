import React from "react";

import { ButtonOutline, ButtonPrimary } from "./Button";

const Hero = () => {
  // const handleDownload = () => {
  //   const link = document.createElement("a");
  //   link.href = "/noor-cv.pdf";
  //   link.download = "noor-cv.pdf";
  //   link.click();
  // };
  return (
    <section id="home" className="pt-28 lg:pt-36">
      <div className="container lg:grid lg:grid-cols-2 lg:gap-10">
        <div>
          <div className="flex items-center gap-3">
            <figure className="img-box w-9 h-9 rounded-full">
              <img
                src="/images/noor-avatar.png"
                width={40}
                height={40}
                alt="noor-portrait"
                className="img-cover"
              />
            </figure>
            <div className="flex items-center gap-1.5 text-zinc-400 text-sm tracking-wide">
              <span className="relative flex items-center gap-1">
                <span className="w-2 h-2 rounded-full border-2 border-emerald-400">
                  <span className="absolute inset-0 rounded-full border-emerald-400 animate-ping"></span>
                </span>
                <span>Available for work</span>
              </span>
            </div>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-extrabold leading-tight max-w-[15ch] sm:max-w-[20ch] lg:max-w-[15ch] mt-5 mb-8 lg:mb-10">
            Building Scalable Modern Websites for the Future
          </h2>

          <div className="flex items-center gap-3">
            <ButtonPrimary
              label="Download CV"
              icon="download"
              href="/noor-cv.pdf"

              // onClick={handleDownload}
            />
            <ButtonOutline
              // href="/noor-cv.pdf"
              // download="noor-cv.pdf"
              label="Scroll down"
              icon="arrow_downward"
            />
          </div>
        </div>

        <div className="hidden lg:block">
          <figure className="w-full max-w-[480px] ml-auto bg-gradient-to-t from-sky-400 via-25% via-sky-400/40 to-65% rounded-[60px] overflow-hidden">
            <img
              src="/images/noor-banner.jpeg"
              width={656}
              height={800}
              alt="noor"
              className="w-full"
            />
          </figure>
        </div>
      </div>
    </section>
  );
};

export default Hero;
