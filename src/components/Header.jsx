import foto from '../assets/foto-profil.jpg'

function Header() {
  const nama = "Muhammad Guspi Ananda";
  const panggilan = "Upi";
  const tagline = "Mahasiswa Sistem Informasi · Aspiring AI Engineer";
  const kampus = "Universitas Ahmad Dahlan";

  return (
    <header className="border-b border-line">
      <div className="mx-auto flex max-w-180 animate-naik items-start gap-4 px-5 pt-10 pb-8 sm:items-center sm:gap-6 sm:px-6 sm:pt-16 sm:pb-12">
        <img
          className="size-18 shrink-0 rounded-xl bg-raised object-cover sm:size-28 sm:rounded-2xl"
          src={foto}
          width="112"
          height="112"
          alt={`Foto ${nama}`}
        />

        <div className="min-w-0">
          <p className="mb-2 font-mono text-xs leading-4 text-ink-3">{kampus}</p>
          <h1 className="text-[26px] leading-[1.15] font-medium tracking-[-0.01em] sm:text-[36px]">
            {nama}
          </h1>
          <p className="mt-2 text-base leading-6 text-ink-2">{tagline}</p>
          <p className="mt-1 text-sm leading-5 text-ink-3">
            Biasa dipanggil <span className="font-medium text-ink">{panggilan}</span>
          </p>
        </div>
      </div>
    </header>
  );
}

export default Header
