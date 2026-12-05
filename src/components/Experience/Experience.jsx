import sysdev from "../../assets/sysdev.jpg";
import uic from "../../assets/uic-seal.png";
import addu from "../../assets/addu.png";
import "./Experience.css";

const experiences = [
  {
    organization: "SAMAHAN Systems Development",
    period: "August 2025 - Present",
    role: "Frontend Developer",
    logo: sysdev,
  },
  {
    organization: "Ateneo de Davao University",
    period: "July 2023 - Present",
    role: "Information Technology Student",
    logo: addu,
  },
  {
    organization: "University of the Immaculate Conception",
    period: "March 2023 - May 2023",
    role: "SHS Work Immersion Student · Computer Systems Servicing",
    logo: uic,
  },
];

const Experience = () => (
  <section className="page-width">
    <h2 className="title">Experience</h2>
    {experiences.map(({ organization, period, role, logo }) => (
      <article key={organization} className="experience-card">
        <img className="mt-2 size-20 shrink-0 rounded-lg object-cover compact:size-[50px]" src={logo} alt="" />
        <div className="flex flex-1 flex-col justify-between">
          <div className="pb-2 text-[12px] text-muted">{period}</div>
          <h3 className="m-0 pb-2 text-[1rem] font-normal">{organization}</h3>
          <div className="mt-1 pb-2 text-[12px] leading-[1.6] font-medium">{role}</div>
        </div>
      </article>
    ))}
  </section>
);

export default Experience;
