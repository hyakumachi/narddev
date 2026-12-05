import React from "react";
import "./Contact.css";
import { FaFacebook, FaLinkedin, FaEnvelope, FaGithub } from "react-icons/fa";

const socials = [
  {
    name: "Facebook",
    icon: <FaFacebook />,
    url: "https://www.facebook.com/pacanza.bernard",
  },
  {
    name: "LinkedIn",
    icon: <FaLinkedin />,
    url: "https://www.linkedin.com/in/bernardpacanza4884/",
  },
  {
    name: "GitHub",
    icon: <FaGithub />,
    url: "https://www.github.com/hyakumachi/",
  },
];

const Contact = () => (
  <div id="contact" className="contact-section scroll-mt-[75px] pb-[1.2rem] text-center">
    <h2 className="mt-0 mb-2 text-[1.5rem] font-semibold">Connect with me</h2>
    <p className="mb-4 text-[0.95rem] text-muted">
      Feel free to reach out on any of the platforms below.
    </p>
    <a href="https://mail.google.com/mail/?view=cm&fs=1&to=pacanza.berns4884%40gmail.com" target="_blank" rel="noopener noreferrer" className="mail-card-link">
      <div className="flex min-w-[260px] max-w-full items-center gap-[0.6rem] py-[0.45rem] pr-[1.1rem] pl-[0.8rem] text-[1rem] [@media(max-width:540px)]:text-center">
        <FaEnvelope className="mail-icon" />
        <div>
          <div className="mail-label">Mail me</div>
          <div className="mail-link">pacanza.berns4884@gmail.com</div>
        </div>
      </div>
    </a>
    <div className="mt-[0.45rem] mb-[0.15rem] text-[1rem] text-muted">or</div>
    <div className="mt-[0.1rem] flex flex-wrap justify-center gap-x-[0.42rem] gap-y-[0.3rem]">
      {socials.map(({ name, icon, url }) => (
        <a
          key={name}
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={name}
          className="contact-social-btn"
        >
          {icon}
        </a>
      ))}
    </div>
  </div>
);

export default Contact;
