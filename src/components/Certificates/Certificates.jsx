const certificates = [
  ["Network Addressing and Basic Troubleshooting", "Cisco", "April 2026", "network-addressing.jpg"],
  ["Cyber Threat Management", "Cisco", "April 2026", "threat-management.jpg"],
  ["Introduction to Cybersecurity", "Cisco", "January 2026", "cybersecurity.jpg"],
  ["CCNA: Introduction to Networks", "Cisco Networking Academy", "January 2026", "ccna.jpg"],
];

export default function Certificates() {
  return (
    <section className="page-width">
      <h1 className="title">Certificates</h1>
      <ul className="grid list-none gap-3 p-0">
        {certificates.map(([title, issuer, date, file]) => (
          <li key={title} className="rounded-xl bg-(--card-bg) p-4">
            <details>
              <summary className="cursor-pointer outline-none! shadow-none! focus-visible:underline!">{title}</summary>
              <a href={`/certificates/${file}`} aria-label={`Open full-size certificate for ${title}`}>
                <img src={`/certificates/${file}`} alt={`${title} certificate awarded to Bernard Louie Pacanza`} className="mt-3 w-full" loading="lazy" />
              </a>
            </details>
            <p className="mt-2 text-sm text-muted">{issuer} · {date}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
