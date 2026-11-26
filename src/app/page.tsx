import { BlurFade } from "@/components/ui/blur-fade";
import { ShimmerLink } from "@/components/ui/shimmer-link";
import { Badge } from "@/components/ui/badge";
import FolderSection from "@/components/folder-section";
import { Blossom, Posy, Sprig } from "@/components/flowers";

const EMAIL = "ogechukwumordi@gmail.com";
const LINKEDIN = "https://www.linkedin.com/in/ogechukwumordi/";

const CERTS = [
  { code: "AZ-305", name: "Azure Solutions Architect Expert" },
  { code: "AZ-104", name: "Azure Administrator Associate" },
  { code: "AZ-900", name: "Azure Fundamentals" },
];

const STEPS = [
  ["Reproduce it", "See the fault for myself before changing anything."],
  ["Find the layer", "Identity, network, compute or storage."],
  ["Change one thing", "Then test again, so I know what fixed it."],
  ["Write it down", "So nobody starts from zero next time."],
];

function Portrait() {
  return (
    <div className="relative mx-auto w-[min(62vw,330px)] md:mr-0">
      {/* photo print, slightly turned, held by washi tape */}
      <div
        className="relative rotate-[-2.5deg] rounded-[14px] bg-surface p-2.5 pb-9"
        style={{
          boxShadow:
            "0 0 0 1px oklch(0.255 0.032 262 / 0.06), 0 2px 4px oklch(0.255 0.032 262 / 0.06), 0 24px 48px -18px oklch(0.255 0.032 262 / 0.35)",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/img/oge.webp"
          alt="Portrait of Ogechukwu Mordi"
          width={640}
          height={800}
          fetchPriority="high"
          className="block aspect-[4/5] w-full rounded-[8px] object-cover"
        />
        <span className="absolute bottom-2.5 right-4 font-serif text-[15px] text-ink-2">Oge</span>
        <span
          aria-hidden
          className="absolute -top-3 left-1/2 h-7 w-28 -translate-x-1/2 rotate-[3deg]"
          style={{
            background: "color-mix(in oklch, var(--pink-deep), transparent 30%)",
            clipPath:
              "polygon(0 8%, 4% 0, 8% 10%, 12% 0, 88% 0, 92% 10%, 96% 0, 100% 8%, 100% 92%, 96% 100%, 92% 90%, 88% 100%, 12% 100%, 8% 90%, 4% 100%, 0 92%)",
          }}
        />
      </div>
      <Posy className="absolute -bottom-6 -left-11 sm:-left-16" scale={1.05} />
      <Blossom size={34} petal="var(--blue-deep)" petals={6} rotate={20} className="pointer-events-none absolute -top-5 -right-3" />
      <Sprig height={70} color="var(--leaf)" className="pointer-events-none absolute -right-7 top-4 rotate-[28deg]" />
    </div>
  );
}

export default function Home() {
  return (
    <main className="overflow-x-clip">
      {/* top bar */}
      <header className="mx-auto flex max-w-[1080px] items-center justify-between px-5 pt-6 sm:px-8">
        <a href="#" className="flex items-center gap-2 font-serif text-[17px] text-ink">
          <Blossom size={20} rotate={8} />
          Oge Mordi
        </a>
        <nav className="flex items-center gap-5 text-[14px] text-ink-2">
          <a className="transition-colors hover:text-ink max-sm:hidden" href="#folders">Folders</a>
          <a className="transition-colors hover:text-ink" href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn</a>
          <a className="transition-colors hover:text-ink" href="#contact">Contact</a>
        </nav>
      </header>

      {/* hero */}
      <section className="mx-auto grid max-w-[1080px] items-center gap-12 px-5 pt-10 pb-16 sm:px-8 md:grid-cols-[1.12fr_0.88fr] md:gap-14 md:pt-20 md:pb-28">
        <div>
          <BlurFade delay={0.02}>
            <h1 className="font-serif text-[clamp(2.6rem,1.5rem+4.4vw,4.6rem)] leading-[1.02] tracking-[-0.02em] text-ink">
              Ogechukwu Mordi
            </h1>
          </BlurFade>
          <BlurFade delay={0.08}>
            <p className="mt-4 text-[clamp(1.15rem,1rem+0.5vw,1.4rem)] font-medium text-ink">Cloud Support Engineer</p>
          </BlurFade>
          <BlurFade delay={0.14}>
            <p className="mt-4 max-w-[52ch] text-[17px] leading-[1.65] text-ink-2">
              I work hands-on with Microsoft Azure, Windows Server and Microsoft 365: identity, networking, high
              availability and automation. When something breaks, I find the layer it lives in, fix it, and write
              down what I learned.
            </p>
          </BlurFade>
          <BlurFade delay={0.2}>
            <ul className="mt-7 flex flex-wrap gap-2" aria-label="Microsoft certifications">
              {CERTS.map((c) => (
                <li key={c.code}>
                  <Badge
                    variant="outline"
                    className="h-7 gap-1.5 rounded-full border-transparent bg-[color-mix(in_oklch,var(--blue),white_45%)] px-3 text-[12.5px] text-ink shadow-hairline"
                  >
                    <span className="font-mono text-[11.5px] font-medium text-blue-ink">{c.code}</span>
                    {c.name}
                  </Badge>
                </li>
              ))}
            </ul>
          </BlurFade>
          <BlurFade delay={0.26}>
            <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-3">
              <ShimmerLink
                href="/Ogechukwu-Mordi-CV.pdf"
                download
                background="var(--ink)"
                shimmerColor="oklch(0.86 0.08 355)"
                shimmerDuration="3.2s"
                className="h-11 px-5 text-[15px] font-medium"
              >
                Download CV
              </ShimmerLink>
              <a href="/Ogechukwu-Mordi-CV.docx" download className="text-[15px] text-ink-2 underline decoration-line underline-offset-4 transition-colors hover:text-ink hover:decoration-ink-3">
                Word version
              </a>
              <a href="#folders" className="text-[15px] text-ink-2 underline decoration-line underline-offset-4 transition-colors hover:text-ink hover:decoration-ink-3">
                Open the folders
              </a>
            </div>
          </BlurFade>
        </div>

        <BlurFade delay={0.12} className="max-md:order-first max-md:mt-4 md:justify-self-end">
          <Portrait />
        </BlurFade>
      </section>

      {/* folders */}
      <section id="folders" className="relative scroll-mt-6 px-5 pt-4 pb-20 sm:px-8 md:pt-6 md:pb-32">
        <div className="mx-auto max-w-[1080px]">
          <div className="mx-auto mb-12 max-w-[560px] text-center sm:mb-14">
            <h2 className="font-serif text-[clamp(1.8rem,1.3rem+1.8vw,2.5rem)] leading-tight text-ink">Open a folder</h2>
            <p className="mt-3 text-[16px] text-ink-2">Certifications and skills, filed by platform.</p>
          </div>
          <FolderSection />
        </div>
        <Sprig height={150} className="pointer-events-none absolute top-24 left-[3%] hidden -rotate-12 opacity-80 lg:block" />
        <Blossom size={46} petal="var(--pink-deep)" className="pointer-events-none absolute right-[5%] top-14 hidden lg:block" rotate={-10} />
      </section>

      {/* method + education */}
      <section className="border-t border-line">
        <div className="mx-auto grid max-w-[1080px] gap-14 px-5 py-20 sm:px-8 md:grid-cols-2 md:gap-20 md:py-24">
          <div>
            <h2 className="font-serif text-[clamp(1.6rem,1.25rem+1.2vw,2.1rem)] leading-tight text-ink">How I troubleshoot</h2>
            <ol className="mt-7 space-y-5">
              {STEPS.map(([title, text], i) => (
                <li key={title} className="grid grid-cols-[2rem_1fr] items-baseline">
                  <span className="font-mono text-[13px] text-ink-3 tabular-nums">{i + 1}</span>
                  <span>
                    <span className="block text-[16.5px] font-medium text-ink">{title}</span>
                    <span className="mt-0.5 block text-[15.5px] leading-relaxed text-ink-2">{text}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h2 className="font-serif text-[clamp(1.6rem,1.25rem+1.2vw,2.1rem)] leading-tight text-ink">Education</h2>
            <p className="mt-7 text-[16.5px] font-medium text-ink">Higher National Diploma, Business Administration and Management</p>
            <p className="mt-1 text-[15.5px] text-ink-2">Distinction · Yaba College of Technology</p>
            <p className="mt-6 max-w-[46ch] text-[15.5px] leading-relaxed text-ink-2">
              A business background keeps me close to what an outage really is: a team that cannot work, or a
              customer left waiting. I explain fixes in plain language and prioritise by impact.
            </p>
          </div>
        </div>
      </section>

      {/* contact */}
      <footer id="contact" className="relative bg-paper-2">
        <div className="mx-auto flex max-w-[1080px] flex-col gap-10 px-5 pt-20 pb-12 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="font-serif text-[clamp(1.8rem,1.3rem+1.8vw,2.5rem)] leading-tight text-ink">Get in touch</h2>
            <a
              href={`mailto:${EMAIL}`}
              className="mt-4 inline-block text-[clamp(1.05rem,0.95rem+0.6vw,1.35rem)] text-ink underline decoration-pink-deep decoration-2 underline-offset-[6px] transition-colors hover:decoration-ink"
            >
              {EMAIL}
            </a>
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[15px] text-ink-2">
              <a className="hover:text-ink" href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn</a>
              <a className="hover:text-ink" href="/Ogechukwu-Mordi-CV.pdf" download>CV (PDF)</a>
              <a className="hover:text-ink" href="/Ogechukwu-Mordi-CV.docx" download>CV (Word)</a>
            </div>
          </div>
          <Posy scale={0.95} className="relative self-end max-md:hidden" />
        </div>
        <div className="mx-auto max-w-[1080px] px-5 pb-8 text-[13px] text-ink-3 sm:px-8">© 2026 Ogechukwu Mordi</div>
      </footer>
    </main>
  );
}
