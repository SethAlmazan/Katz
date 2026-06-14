import Image from "next/image";

const gallery = [
  {
    title: "Ocean Stories",
    image: "/images/photo1.jpg",
    description: "A collection of visual stories inspired by the sea.",
  },
  {
    title: "Wildlife Moments",
    image: "/images/photo2.jpg",
    description: "Photography focused on nature, life, and movement.",
  },
  {
    title: "Conservation Work",
    image: "/images/photo3.jpg",
    description: "Projects connected to environmental awareness.",
  },
];

const projects = [
  "Photography & Videography",
  "Oceans of Hope",
  "Creative Projects",
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#071111] text-white">
      <nav className="fixed left-0 top-0 z-50 flex w-full items-center justify-between px-6 py-5 text-sm backdrop-blur-md md:px-12">
        <h1 className="tracking-[0.3em] text-white/90">Katz Cerna</h1>

        <div className="hidden gap-8 text-white/75 md:flex">
          <a href="#home" className="hover:text-white">Home</a>
          <a href="#about" className="hover:text-white">About</a>
          <a href="#gallery" className="hover:text-white">Gallery</a>
          <a href="#projects" className="hover:text-white">Projects</a>
          <a href="#contact" className="hover:text-white">Contact</a>
        </div>
      </nav>

      <section id="home" className="relative flex min-h-screen items-center justify-center overflow-hidden">
        <Image
          src="/images/hero.jpg"
          alt="Hero background"
          fill
          priority
          className="object-cover"
        />

        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-[#071111]" />

        <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
          <p className="mb-5 text-sm uppercase tracking-[0.5em] text-white/70">
            Portfolio / Photography / Stories
          </p>

          <h2 className="font-serif text-5xl leading-tight md:text-8xl">
            Living in a <br /> Visual World
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-white/75 md:text-lg">
            A personal portfolio for showcasing photography, creative projects,
            stories, and meaningful work.
          </p>

          <a
            href="#gallery"
            className="mt-10 inline-block rounded-full border border-white/40 px-8 py-3 text-sm uppercase tracking-[0.25em] text-white/90 transition hover:bg-white hover:text-black"
          >
            Explore
          </a>
        </div>
      </section>

      <section id="about" className="mx-auto grid max-w-6xl gap-10 px-6 py-28 md:grid-cols-2 md:px-12">
        <div>
          <p className="mb-4 text-sm uppercase tracking-[0.4em] text-cyan-200/70">
            About Me
          </p>

          <h2 className="font-serif text-4xl leading-tight md:text-6xl">
            Chichi Baho kaayo.
          </h2>
        </div>

        <div className="space-y-6 text-white/70">
          <p>
           AKo si Gian Baho Kaayo
          </p>

          <p>
            Chuchai the great and kohi baboy na.
          </p>
        </div>
      </section>

      <section id="gallery" className="px-6 py-24 md:px-12">
        <div className="mx-auto mb-12 max-w-6xl">
          <p className="mb-4 text-sm uppercase tracking-[0.4em] text-cyan-200/70">
            Gallery
          </p>

          <h2 className="font-serif text-4xl md:text-6xl">
            Selected Works
          </h2>
        </div>

        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">
          {gallery.map((item) => (
            <div
              key={item.title}
              className="group overflow-hidden rounded-3xl border border-white/10 bg-white/5"
            >
              <div className="relative h-[420px] overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
              </div>

              <div className="-mt-32 relative z-10 p-6">
                <h3 className="font-serif text-3xl">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-white/70">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="projects" className="mx-auto max-w-6xl px-6 py-28 md:px-12">
        <p className="mb-4 text-sm uppercase tracking-[0.4em] text-cyan-200/70">
          Projects
        </p>

        <h2 className="mb-12 font-serif text-4xl md:text-6xl">
          Featured Sections
        </h2>

        <div className="grid gap-4">
          {projects.map((project, index) => (
            <div
              key={project}
              className="group flex items-center justify-between border-b border-white/15 py-8"
            >
              <div>
                <p className="text-sm text-white/40">
                  0{index + 1}
                </p>
                <h3 className="mt-2 font-serif text-3xl transition group-hover:translate-x-3 md:text-5xl">
                  {project}
                </h3>
              </div>

              <span className="text-3xl text-white/40 transition group-hover:text-white">
                →
              </span>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="px-6 py-28 text-center md:px-12">
        <p className="mb-4 text-sm uppercase tracking-[0.4em] text-cyan-200/70">
          Contact
        </p>

        <h2 className="mx-auto max-w-3xl font-serif text-4xl md:text-6xl">
          Let’s create something meaningful.
        </h2>

        <a
          href="mailto:your@email.com"
          className="mt-10 inline-block rounded-full bg-white px-8 py-3 text-sm uppercase tracking-[0.25em] text-black transition hover:bg-cyan-100"
        >
          Email Me
        </a>
      </section>

      <footer className="border-t border-white/10 px-6 py-8 text-center text-sm text-white/40">
        © 2026 Katz Cerna. All Rights Reserved.
      </footer>
    </main>
  );
}