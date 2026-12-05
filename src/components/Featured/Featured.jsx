import { useRef, useState } from "react";
import { FiArrowRight, FiGithub, FiGlobe, FiPackage, FiPrinter } from "react-icons/fi";
import rideviaHomepage from "./ridevia-homepage.png";
import odinCalc from "./odin-calc.webp";
import odinInfo from "./odin-info-site.webp";
import masterBall from "./pokemon-masterball.png";
import samahanHomepage from "./samahan-homepage.webp";
import "./Featured.css";

const featuredProjects = [
  {
    name: "Ridevia",
    screenshot: rideviaHomepage,
    description: "A car rental app where guests check availability and reserve vehicles, and staff manage the fleet and bookings.",
    stack: ["React", "Vite", "Tailwind CSS", "Supabase"],
    source: "https://github.com/hyakumachi/Ridevia",
  },
  {
    name: "SAMAHAN Website 2025-26",
    screenshot: samahanHomepage,
    description: "Ateneo de Davao’s student government website, with guides, office directories, and monthly reports for students.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    source: "https://github.com/SAMAHAN-Systems-Development/samahan-frontend",
  },
];

const allProjects = [
  ...featuredProjects,
  {
    name: "Odin Inventory App",
    icon: <FiPackage />,
    description: "An inventory manager for organizing items by category and tracking prices and stock levels.",
    stack: ["Node.js", "Express", "EJS", "PostgreSQL"],
    source: "https://github.com/hyakumachi/odin-inventory-app",
  },
  {
    name: "Odin Info Site",
    screenshot: odinInfo,
    description: "A profile of fighting game competitor Daigo Umehara, with career highlights and a look at EVO Moment 37.",
    stack: ["Express", "HTML", "Tailwind CSS"],
    source: "https://github.com/hyakumachi/odin-info-site",
    demo: "https://hyakumachi.github.io/odin-info-site/",
  },
  {
    name: "Odin Calc",
    screenshot: odinCalc,
    description: "A browser calculator with keyboard input, decimal arithmetic, and chained operations.",
    stack: ["HTML", "CSS", "JavaScript"],
    source: "https://github.com/hyakumachi/odin-calc",
    demo: "https://hyakumachi.github.io/odin-calc/",
  },
  {
    name: "Pokémon React",
    logo: masterBall,
    description: "Play as Gengar in a turn-based battle against Reshiram. Choose a move and watch each Pokémon’s HP change.",
    stack: ["React", "JavaScript", "CSS"],
    source: "https://github.com/hyakumachi/pokemon-react",
  },
  {
    name: "PrintSari",
    icon: <FiPrinter />,
    description: "A print shop management app for point-of-sale orders, inventory, expenses, and financial reporting.",
    stack: ["Flutter", "Dart", "Supabase"],
    source: "https://github.com/GuyWithBag/printsari_sia",
  },
];

const buttonStyle = "inline-flex items-center gap-1.5 rounded-[20px] border border-solid border-ink bg-(--page-bg) px-3 py-1.5 text-[0.75rem] leading-none font-semibold text-ink hover:bg-ink hover:text-inverse focus:bg-ink focus:text-inverse";

const Featured = ({ showAll = false }) => {
  const dialog = useRef(null);
  const [selected, setSelected] = useState(null);

  function openImage(project) {
    setSelected(project);
    dialog.current.showModal();
  }

  const Heading = showAll ? "h1" : "h2";
  return (
    <section id="projects" className="page-width scroll-mt-[75px]">
      <header className="mb-4 flex items-baseline justify-between gap-3">
        <Heading className="m-0 text-[1.5rem] font-normal">{showAll ? "Projects" : "Featured Projects"}</Heading>
        {!showAll && <a href="/projects/" className="inline-flex shrink-0 items-center gap-1.5 text-sm text-muted hover:text-ink">
          View more <FiArrowRight aria-hidden="true" />
        </a>}
      </header>
      <div className="grid gap-4 min-[620px]:grid-cols-2">
        {(showAll ? allProjects : featuredProjects).map((project) => (
          <article key={project.name} className="project-card flex min-w-0 flex-col rounded-xl p-4">
            <div className="mb-4 grid aspect-video place-items-center rounded-lg bg-(--card-bg)">
              {project.screenshot || project.logo ? (
                <button type="button" onClick={() => openImage(project)} aria-haspopup="dialog"
                  aria-label={`Enlarge ${project.name} image`} className="grid size-full cursor-zoom-in place-items-center border-0 bg-transparent p-0">
                  <img src={project.screenshot || project.logo} alt="" className={project.screenshot ? "block w-full rounded-lg" : "size-16 object-contain"} />
                </button>
              ) : (
                <span aria-hidden="true" className="flex text-5xl text-muted">{project.icon}</span>
              )}
            </div>
            <h3 className="m-0 text-lg font-semibold">{project.name}</h3>
            <p className="mt-2 mb-4 text-sm leading-normal text-muted">{project.description}</p>
            <div className="mt-auto flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span key={tech} className="inline-flex items-center whitespace-nowrap rounded-[5px] border border-solid border-ink bg-ink px-2 py-0.5 text-[11px] font-medium tracking-[0.03em] text-inverse">{tech}</span>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.demo && <a className={buttonStyle} href={project.demo} target="_blank" rel="noopener noreferrer"><FiGlobe aria-hidden="true" />Live Demo</a>}
              <a className={buttonStyle} href={project.source} target="_blank" rel="noopener noreferrer"><FiGithub aria-hidden="true" />Source Code</a>
            </div>
          </article>
        ))}
      </div>
      <dialog ref={dialog} className="project-image-dialog" aria-label={`${selected?.name ?? "Project"} image`}
        onClick={event => { if (event.target === event.currentTarget) dialog.current.close(); }}>
        {selected && <img src={selected.screenshot || selected.logo} alt={`${selected.name} ${selected.screenshot ? "screenshot" : "logo"}`} />}
        <button type="button" aria-label="Close image" onClick={() => dialog.current.close()}>×</button>
      </dialog>
    </section>
  );
};

export default Featured;
