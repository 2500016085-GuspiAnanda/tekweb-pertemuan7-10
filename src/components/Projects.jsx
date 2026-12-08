function Projects() {
  const projects = [
    {
      id: 1,
      judul: "AI English Tutor",
      deskripsi:
        "Web app tutor bahasa Inggris berbasis AI untuk mahasiswa yang sedang bersiap menghadapi TOEFL ITP",
      teknologi: ["Next.js", "FastAPI", "PostgreSQL", "DeepSeek API"],
      selesai: true,
      link: "https://ai-english-tutor-blush.vercel.app",
    },
    {
      id: 2,
      judul: "Website Portofolio AI Engineer",
      deskripsi:
        "Website portofolio pribadi bertema gelap dengan bagian Tentang Saya dan Skills",
      teknologi: ["HTML", "Tailwind CSS"],
      selesai: false,
      link: "",
    },
    {
      id: 3,
      judul: "Vyra Creative Studio",
      deskripsi:
        "Studio konten sinematik berbasis AI untuk brand kecantikan dan skincare",
      teknologi: ["AI Video", "CapCut", "ElevenLabs"],
      selesai: false,
      link: "",
    },
    {
      id: 4,
      judul: "Aplikasi Kasir UMKM",
      deskripsi:
        "Aplikasi kasir (POS) berbasis web untuk UMKM, dibuat saat hackathon praktikum Teknologi Web",
      teknologi: ["HTML", "CSS", "JavaScript"],
      selesai: false,
      link: "",
    },
  ];

  const jumlahSelesai = projects.filter((p) => p.selesai).length;
  const persenSelesai = (jumlahSelesai / projects.length) * 100;

  return (
    <section className="mx-auto max-w-180 animate-naik px-5 pt-10 [animation-delay:120ms] sm:px-6 sm:pt-14">
      <div className="mb-3 flex items-baseline justify-between gap-4">
        <h2 className="text-xl leading-7 font-medium">Proyek</h2>
        <p className="font-mono text-xs leading-4 text-ink-3 tabular-nums">
          {jumlahSelesai} dari {projects.length} selesai
        </p>
      </div>

      {/* Bar progres: satu-satunya bidang oranye di halaman */}
      <div className="mb-2 h-1 overflow-hidden rounded-xs bg-raised" aria-hidden="true">
        <div className="h-full rounded-xs bg-accent" style={{ width: `${persenSelesai}%` }} />
      </div>

      <ol>
        {projects.map((project, index) => (
          <li
            key={project.id}
            className="grid grid-cols-[28px_1fr] gap-x-2 border-b border-line py-6 sm:grid-cols-[40px_1fr] sm:gap-x-3"
          >
            <span className="font-mono text-xs leading-6 text-ink-3 tabular-nums">
              {String(index + 1).padStart(2, "0")}
            </span>

            <div className="min-w-0">
              <div className="flex flex-col items-start gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-3">
                <h3 className="text-[17px] leading-6 font-medium">{project.judul}</h3>

                {/* Titik status: penuh = selesai, cincin = masih berjalan */}
                <span className="inline-flex items-center gap-2 text-[13px] leading-5 text-ink-2">
                  <span
                    className={
                      project.selesai
                        ? "size-2 rounded-full bg-positive"
                        : "size-2 rounded-full border-[1.5px] border-accent-ink"
                    }
                  />
                  {project.selesai ? "Selesai" : "Dalam pengerjaan"}
                </span>
              </div>

              <p className="mt-2 text-[15px] leading-6 text-ink-2">{project.deskripsi}</p>

              <ul className="mt-3 flex flex-wrap gap-2">
                {project.teknologi.map((tek) => (
                  <li
                    key={tek}
                    className="rounded-md bg-raised px-2 py-1 font-mono text-xs leading-4 text-ink-2"
                  >
                    {tek}
                  </li>
                ))}
              </ul>

              {project.link && (
                <a
                  className="group mt-4 inline-flex items-center gap-1 rounded-sm text-sm leading-5 font-medium text-accent-ink transition-colors duration-150 ease-soft hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                >
                  Lihat proyek
                  <svg
                    className="transition-transform duration-150 ease-soft group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M7 17 17 7" />
                    <path d="M7 7h10v10" />
                  </svg>
                </a>
              )}
            </div>
          </li>
        ))}
      </ol>

      <footer className="pt-12 pb-10 font-mono text-xs leading-4 text-ink-3">
        © {new Date().getFullYear()} Muhammad Guspi Ananda
      </footer>
    </section>
  );
}

export default Projects
