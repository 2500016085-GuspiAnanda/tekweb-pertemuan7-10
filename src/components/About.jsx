function About() {
  const bio =
    "Saya mahasiswa Sistem Informasi di Universitas Ahmad Dahlan yang sedang belajar menjadi AI Engineer, dengan fokus pada agentic AI. Di luar kuliah, saya juga aktif di komunitas Web3.";

  const skills = [
    { id: 1, nama: "HTML & CSS", level: "Mahir" },
    { id: 2, nama: "JavaScript", level: "Menengah" },
    { id: 3, nama: "React", level: "Pemula" },
    { id: 4, nama: "Python", level: "Menengah" },
    { id: 5, nama: "SQL (MySQL & PostgreSQL)", level: "Menengah" },
    { id: 6, nama: "AI Video Production", level: "Mahir" },
  ];

  return (
    <section className="mx-auto max-w-180 animate-naik px-5 pt-10 [animation-delay:60ms] sm:px-6 sm:pt-12">
      <h2 className="mb-3 text-xl leading-7 font-medium">Tentang saya</h2>
      <p className="max-w-[62ch] text-base leading-6.5 text-ink-2">{bio}</p>

      <h3 className="mt-8 mb-2 flex items-baseline gap-2 text-sm leading-5 font-medium">
        Skills
        <span className="font-mono text-xs font-normal text-ink-3">{skills.length}</span>
      </h3>

  
      <ul className="grid grid-cols-1 sm:grid-cols-2 sm:gap-x-8">
        {skills.map((skill) => (
          <li
            key={skill.id}
            className="flex min-h-11 items-center justify-between gap-3 border-t border-line text-[15px]"
          >
            <span>{skill.nama}</span>
            <span
              className={
                skill.level === "Mahir"
                  ? "shrink-0 font-mono text-xs leading-4 text-accent-ink"
                  : "shrink-0 font-mono text-xs leading-4 text-ink-3"
              }
            >
              {skill.level}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default About
