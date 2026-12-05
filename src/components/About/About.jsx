import React from "react";
import pfp from "/src/assets/pfp.jpg";
import { FaLinkedinIn, FaFacebookF } from "react-icons/fa";
import { FaDownload } from "react-icons/fa6";
import { FiGithub } from "react-icons/fi";
import { SiGmail } from "react-icons/si";

const socials = [
  {
    icon: <FiGithub />,
    url: "https://github.com/hyakumachi",
    label: "GitHub",
  },
  {
    icon: <FaLinkedinIn />,
    url: "https://www.linkedin.com/in/bernardpacanza4884/",
    label: "LinkedIn",
  },
  {
    icon: <SiGmail />,
    url: "https://mail.google.com/mail/?view=cm&fs=1&to=pacanza.berns4884%40gmail.com",
    label: "Compose in Gmail",
  },
  {
    name: "Facebook",
    icon: <FaFacebookF />,
    url: "https://www.facebook.com/pacanza.bernard",
  },
];

const About = () => {
  return (
    <div className="page-width">
      <div className="mt-[75px] grid w-full grid-cols-[1fr_minmax(0,200px)] grid-rows-[1fr_auto_1fr] gap-x-4 pt-[20px] compact:mt-[50px] compact:flex compact:flex-col compact:gap-2 compact:pt-[15px]">
        <div className="col-start-1 row-start-2 self-center text-left compact:w-full compact:text-center">
          <h1 className="m-0 text-[clamp(1.875rem,3.6vw,2.7rem)] whitespace-nowrap">Bernard Pacanza</h1>
          <p className="my-0 text-[0.9375rem] compact:mb-[1em]">Information Technology Student</p>
        </div>
        <img src={pfp} alt="Profile" className="col-start-2 row-span-3 row-start-1 h-auto w-full max-w-[180px] self-end justify-self-end rounded-[10%] compact:self-center" />
        <div className="col-start-1 row-start-3 m-0 flex flex-wrap items-end self-end compact:self-stretch compact:items-center gap-3 text-[1.1rem] compact:my-4 compact:justify-center">
          <button
            className="flex cursor-pointer items-center gap-2 rounded-md border border-solid border-ink bg-(--page-bg) px-[0.8rem] py-[0.4rem] text-[0.875rem] font-semibold text-ink transition-all duration-200 ease-in-out hover:bg-ink hover:text-inverse"
            aria-label="Download Resume"
            onClick={() =>
              window.open("/Bernard_Pacanza_Resume.pdf", "_blank", "noopener,noreferrer")
            }
          >
            <FaDownload size={15} aria-hidden="true" />
            Resume
          </button>

          {socials.map((social, index) => (
            <a
              className="inline-flex items-center justify-center rounded-md bg-transparent p-[0.4rem] text-ink transition-all duration-200 hover:bg-ink hover:text-inverse"
              key={index}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label}
            >
              {social.icon}
            </a>
          ))}
        </div>
      </div>

      <div className="mt-5 compact:text-center">
        <h2 className="mb-0">
          <span className="text-[clamp(1.2rem,2vw+0.5rem,1.5rem)] font-bold">
            Hello! 👋 — I'm a developer from the Philippines with a strong
            interest in full stack and mobile development.
          </span>
          <span className="text-[clamp(1.2rem,2vw+0.5rem,1.5rem)] font-normal opacity-50">
            {" "}
            I enjoy turning ideas into working products and learning how to make
            software that's clean, efficient, and easy to maintain.
          </span>
        </h2>
      </div>
    </div>
  );
};

export default About;
