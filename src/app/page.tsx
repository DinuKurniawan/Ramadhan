const greetingCards = [
  {
    title: "Mohon maaf lahir dan batin",
    description:
      "Di hari yang fitri ini, semoga setiap salah yang pernah singgah luluh bersama niat tulus untuk saling memaafkan.",
  },
  {
    title: "Kembali ke hati yang bersih",
    description:
      "Lebaran menjadi pengingat untuk membuka lembar baru dengan jiwa yang lebih tenang, lapang, dan penuh syukur.",
  },
  {
    title: "Silaturahmi yang menghangatkan",
    description:
      "Semoga rumah-rumah dipenuhi tawa, obrolan yang menenangkan, dan kebersamaan yang membuat hati kembali utuh.",
  },
];

const meaningCards = [
  {
    label: "Syukur",
    title: "Mensyukuri nikmat yang sederhana",
    description:
      "Dari meja makan yang ramai hingga peluk hangat keluarga, semoga kita selalu melihat indahnya berkah kecil yang hadir setiap hari.",
  },
  {
    label: "Maaf",
    title: "Melepaskan beban di hati",
    description:
      "Hari Raya adalah waktu terbaik untuk menurunkan ego, menyambung kembali yang renggang, dan memperluas ruang damai di hati.",
  },
  {
    label: "Doa",
    title: "Menguatkan harapan baik",
    description:
      "Semoga setiap doa yang dipanjatkan selama Ramadhan berbuah ketenangan, kesehatan, dan kebahagiaan bagi orang-orang tercinta.",
  },
  {
    label: "Harapan",
    title: "Melangkah ke hari baru",
    description:
      "Semoga selepas Lebaran, langkah kita tetap ringan dalam kebaikan dan hati kita tetap dekat dengan nilai-nilai yang suci.",
  },
];

const prayers = [
  "Semoga Allah menerima amal ibadah kita dan melimpahkan keberkahan untuk keluarga kita.",
  "Semoga rumah kita dipenuhi damai, kesehatan, dan rezeki yang baik sepanjang tahun.",
  "Semoga silaturahmi yang terjalin di Hari Raya membawa hati yang lebih lembut dan penuh kasih.",
];

export default function Home() {
  return (
    <div className="bg-[#f7f4ec] text-[#10231d]">
      <section className="relative isolate overflow-hidden bg-[linear-gradient(180deg,#08211a_0%,#11362c_68%,#19493d_100%)] text-white">
        <div className="absolute inset-x-0 top-0 h-80 bg-[radial-gradient(circle_at_top,_rgba(108,210,170,0.28),_transparent_52%)]" />
        <div className="absolute right-0 top-20 h-72 w-72 rounded-full bg-emerald-300/10 blur-3xl" />
        <div className="absolute left-0 top-48 h-64 w-64 rounded-full bg-amber-200/10 blur-3xl" />

        <div className="relative mx-auto max-w-6xl px-6 pb-20 pt-6 lg:px-8">
          <header className="flex items-center justify-between rounded-full border border-white/10 bg-white/5 px-5 py-4 backdrop-blur">
            <div>
              <p className="text-sm font-semibold tracking-[0.3em] text-emerald-200 uppercase">
                Eid Mubarak
              </p>
              <p className="text-sm text-white/70">Ucapan Hari Lebaran yang hangat dan elegan</p>
            </div>

            <nav className="hidden items-center gap-8 text-sm text-white/80 md:flex">
              <a className="transition hover:text-white" href="#ucapan">
                Ucapan
              </a>
              <a className="transition hover:text-white" href="#makna">
                Makna
              </a>
              <a className="transition hover:text-white" href="#doa">
                Doa
              </a>
              <a className="transition hover:text-white" href="#penutup">
                Penutup
              </a>
            </nav>
          </header>

          <div className="grid gap-14 py-16 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
            <div>
              <div className="inline-flex rounded-full border border-emerald-300/20 bg-white/8 px-4 py-2 text-sm text-emerald-100 backdrop-blur">
                1 Syawal 1447 H
              </div>

              <h1 className="mt-8 max-w-3xl text-5xl font-semibold leading-tight tracking-tight sm:text-6xl">
                Selamat Hari Raya Idul Fitri.
              </h1>

              <p className="mt-6 max-w-2xl text-lg leading-8 text-white/72">
                Di hari yang suci ini, semoga hati kita kembali lapang,
                langkah-langkah kita dipenuhi kebaikan, dan setiap rumah
                diselimuti damai, syukur, serta kebersamaan yang menenangkan.
              </p>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <a
                  className="inline-flex items-center justify-center rounded-full bg-[#f3c977] px-6 py-3 text-sm font-semibold text-[#10231d] transition hover:bg-[#f7d898]"
                  href="#ucapan"
                >
                  Baca ucapan
                </a>
                <a
                  className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/6 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/12"
                  href="#doa"
                >
                  Lihat doa terbaik
                </a>
              </div>

              <div className="mt-12 grid gap-4 sm:grid-cols-3">
                {[
                  "Minal aidin wal faizin",
                  "Mohon maaf lahir dan batin",
                  "Semoga penuh berkah dan damai",
                ].map((item) => (
                  <div
                    key={item}
                    className="rounded-3xl border border-white/10 bg-white/6 p-5 backdrop-blur"
                  >
                    <p className="text-sm font-semibold leading-6 text-[#f3c977]">{item}</p>
                  </div>
                ))}
              </div>
            </div>

            <aside className="rounded-[2rem] border border-white/10 bg-white/8 p-8 shadow-2xl shadow-black/20 backdrop-blur">
              <div className="flex items-center justify-between text-sm text-white/70">
                <span>Hari kemenangan</span>
                <span>Lebaran 2026</span>
              </div>

              <h2 className="mt-6 text-3xl font-semibold leading-tight">
                Taqabbalallahu minna wa minkum.
              </h2>

              <p className="mt-4 text-sm leading-7 text-white/72">
                Semoga amal ibadah yang telah dijalani diterima, dosa-dosa
                diampuni, dan Hari Raya ini menjadi titik pulang menuju hati
                yang lebih bersih.
              </p>

              <div className="mt-8 space-y-4">
                {prayers.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-3 rounded-2xl border border-white/8 bg-black/10 px-4 py-4"
                  >
                    <div className="mt-1 h-2.5 w-2.5 rounded-full bg-[#f3c977]" />
                    <p className="text-sm leading-6 text-white/80">{item}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 rounded-3xl bg-[#143128] p-5">
                <p className="text-xs font-semibold tracking-[0.3em] text-emerald-200 uppercase">
                  Pesan singkat
                </p>
                <p className="mt-3 text-lg font-medium text-white">
                  Bersihkan hati, eratkan silaturahmi, dan rayakan kemenangan
                  dengan penuh syukur bersama orang-orang tercinta.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section id="ucapan" className="mx-auto max-w-6xl px-6 py-20 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold tracking-[0.3em] text-[#1f6c57] uppercase">
            Ucapan hangat
          </p>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight text-[#10231d]">
            Rangkaian pesan yang mewakili damai, maaf, dan kebersamaan di Hari Raya.
          </h2>
          <p className="mt-4 text-lg leading-8 text-[#40554f]">
            Website ini kini difokuskan sebagai halaman ucapan Lebaran yang
            menyampaikan kesan tulus dan hangat, bukan lagi promosi atau campaign.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {greetingCards.map((card, index) => (
            <article
              key={card.title}
              className="rounded-[2rem] border border-[#d9d3c5] bg-white p-8 shadow-[0_20px_60px_-45px_rgba(16,35,29,0.6)]"
            >
              <p className="text-sm font-semibold tracking-[0.3em] text-[#1f6c57] uppercase">
                {`0${index + 1}`}
              </p>
              <h3 className="mt-5 text-2xl font-semibold text-[#10231d]">
                {card.title}
              </h3>
              <p className="mt-4 text-base leading-7 text-[#556862]">
                {card.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section
        id="makna"
        className="bg-[linear-gradient(180deg,#10231d_0%,#133028_100%)] py-20 text-white"
      >
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
            <div>
              <p className="text-sm font-semibold tracking-[0.3em] text-emerald-200 uppercase">
                Makna Hari Raya
              </p>
              <h2 className="mt-4 text-4xl font-semibold tracking-tight">
                Lebaran bukan hanya perayaan, tetapi juga ruang untuk pulang ke nilai yang lebih jernih.
              </h2>
              <p className="mt-4 text-lg leading-8 text-white/72">
                Dari rasa syukur hingga keberanian untuk saling memaafkan,
                Idul Fitri mengingatkan kita bahwa kemenangan terbaik adalah
                ketika hati mampu kembali lembut dan damai.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {meaningCards.map((value) => (
                <article
                  key={value.label}
                  className="rounded-[2rem] border border-white/10 bg-white/6 p-7 backdrop-blur"
                >
                  <p className="text-sm font-semibold tracking-[0.3em] text-emerald-200 uppercase">
                    {value.label}
                  </p>
                  <h3 className="mt-4 text-xl font-semibold">{value.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-white/72">
                    {value.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="doa" className="mx-auto max-w-6xl px-6 py-20 lg:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold tracking-[0.3em] text-[#1f6c57] uppercase">
              Doa terbaik
            </p>
            <h2 className="mt-4 text-4xl font-semibold tracking-tight text-[#10231d]">
              Semoga kebahagiaan, kesehatan, dan keberkahan menyertai setiap langkah selepas Lebaran.
            </h2>
          </div>

          <p className="max-w-xl text-base leading-7 text-[#556862]">
            Bagian ini menjadi penutup yang lembut untuk mengirimkan harapan
            terbaik kepada keluarga, sahabat, dan siapa pun yang membuka halaman ini.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {prayers.map((item, index) => (
            <article
              key={item}
              className="rounded-[2rem] border border-[#d9d3c5] bg-[#fffdfa] p-7"
            >
              <p className="text-sm font-semibold tracking-[0.3em] text-[#1f6c57] uppercase">
                {`Doa ${index + 1}`}
              </p>
              <p className="mt-4 text-sm leading-7 text-[#556862]">
                {item}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section id="penutup" className="pb-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="overflow-hidden rounded-[2rem] bg-[linear-gradient(135deg,#10231d_0%,#1f6c57_100%)] p-10 text-white shadow-[0_24px_80px_-40px_rgba(16,35,29,0.9)] lg:p-14">
            <div className="grid gap-10 lg:grid-cols-[1fr_0.7fr] lg:items-center">
              <div>
                <p className="text-sm font-semibold tracking-[0.3em] text-emerald-200 uppercase">
                  Penutup
                </p>
                <h2 className="mt-4 text-4xl font-semibold tracking-tight">
                  Selamat Hari Raya Idul Fitri 1447 H.
                </h2>
                <p className="mt-5 max-w-2xl text-lg leading-8 text-white/80">
                  Dengan ketulusan hati, kami mengucapkan selamat merayakan Hari
                  Kemenangan. Semoga cinta, maaf, dan keberkahan selalu pulang
                  ke rumah Anda.
                </p>
              </div>

              <div className="rounded-[2rem] border border-white/12 bg-black/10 p-7 backdrop-blur">
                <p className="text-sm font-semibold text-[#f3c977]">Pesan akhir</p>
                <div className="mt-5 space-y-4 text-sm leading-7 text-white/80">
                  <p>Semoga hati kembali jernih dan damai.</p>
                  <p>Semoga keluarga senantiasa dalam lindungan-Nya.</p>
                  <p>Semoga silaturahmi membawa kebahagiaan yang panjang.</p>
                </div>
                <p className="mt-8 text-lg font-medium text-white">
                  Mohon maaf lahir dan batin.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
