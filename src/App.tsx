import { useEffect, useRef, useState } from 'react'
import { business } from './business.ts'

const { phone, displayPhone, email, heroPhoto, heroPhotoAlt } = business
const base = import.meta.env.BASE_URL
const bohoPhoto = 'golden-brown-boho-braids.jpg'

const styles = [
  {
    title: 'Long braids',
    description: 'Fine braids with flowing length and golden highlights.',
    photo: 'long-highlighted-braids.jpg',
    alt: 'Long, fine braids with golden highlights',
    position: 'object-[center_46%]',
  },
  {
    title: 'Curly-end braids',
    description: 'Defined braids that finish in a sweep of soft curls.',
    photo: 'curly-end-braids.jpg',
    alt: 'Shoulder-length black braids with curled ends',
    position: 'object-[center_36%]',
  },
  {
    title: 'Boho braids',
    description: 'Loose waves woven through long, textured braids.',
    photo: bohoPhoto,
    alt: 'Long boho braids with loose golden-brown waves',
    position: 'object-[center_38%]',
  },
]

const navigation = [
  { label: 'Braid styles', href: '#styles' },
  { label: 'Our work', href: '#work' },
  { label: 'Booking', href: '#booking' },
]

function Brand() {
  return (
    <a className="inline-flex w-fit items-center gap-2.5 sm:gap-3" href="#home" aria-label={`${business.name} home`}>
      <img className="size-11 shrink-0 object-contain sm:size-13" src={base + business.logo} alt="" width="52" height="52" />
      <span className="grid gap-0.5" aria-hidden="true">
        <strong className="font-display text-2xl leading-none sm:text-[1.75rem]">GodMercy</strong>
        <small className="text-xs leading-none font-semibold tracking-[.12em] uppercase">Hair Braiding</small>
      </span>
    </a>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [selectedStyle, setSelectedStyle] = useState<(typeof styles)[number] | null>(null)
  const menuToggle = useRef<HTMLButtonElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const main = useRef<HTMLElement>(null)

  useEffect(() => {
    if (selectedStyle) dialog.current?.showModal()
  }, [selectedStyle])

  useEffect(() => {
    if (!main.current || !('IntersectionObserver' in window)) return

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed')
          observer.unobserve(entry.target)
        }
      }
    }, { threshold: 0.14 })

    main.current.querySelectorAll('[data-reveal]').forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <a className="sr-only focus:not-sr-only focus:absolute focus:z-30 focus:m-3 focus:bg-paper focus:p-3 focus:text-ink" href="#main">Skip to content</a>

      <header className="relative z-10 border-b border-line bg-paper text-ink" id="home">
        <div
          className="page-width relative grid min-h-18 grid-cols-[1fr_auto] items-center gap-3 md:min-h-21 md:grid-cols-[1fr_auto_1fr]"
          onKeyDown={(event) => {
            if (event.key === 'Escape' && menuOpen) {
              setMenuOpen(false)
              menuToggle.current?.focus()
            }
          }}
        >
          <Brand />
          <button
            className="min-h-11 cursor-pointer rounded-full border border-line px-4 text-sm font-semibold md:hidden"
            ref={menuToggle}
            type="button"
            aria-expanded={menuOpen}
            aria-controls="main-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? 'Close' : 'Menu'}
          </button>
          <nav
            className={`${menuOpen ? 'grid' : 'hidden'} absolute inset-x-0 top-full rounded-b-xl border border-line bg-paper p-2 shadow-xl md:static md:flex md:gap-7 md:border-0 md:bg-transparent md:p-0 md:shadow-none lg:gap-10`}
            id="main-navigation"
            aria-label="Main navigation"
          >
            {navigation.map(({ label, href }) => (
              <a
                className="rounded-md px-3 py-3 text-sm font-medium text-muted hover:text-wine md:px-0"
                key={href}
                href={href}
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </a>
            ))}
          </nav>
          <a className="pill hidden border-wine/30 text-wine hover:bg-wine hover:text-paper md:inline-flex md:justify-self-end" href="#booking">Book a braid</a>
        </div>
      </header>

      <main id="main" ref={main} tabIndex={-1}>
        <section className="hero-wash overflow-hidden bg-paper" aria-labelledby="hero-heading">
          <div className="page-width grid items-center gap-8 py-11 sm:py-14 md:min-h-[clamp(34rem,50vw,49rem)] md:grid-cols-[1fr_1.08fr] md:gap-4 lg:gap-8">
            <div className="relative z-1 md:pb-7">
              <p className="hero-rise section-label mb-5 flex items-center gap-3 text-bronze before:h-px before:w-7 before:bg-current md:mb-7">
                Hair braiding with Bukola
              </p>
              <h1 className="font-display text-[clamp(3.5rem,11vw,6.75rem)] leading-[.87] tracking-[-.045em] md:text-[clamp(4.4rem,8.5vw,9rem)]" id="hero-heading">
                <span className="hero-rise block [--motion-delay:80ms]">Hair braiding</span>{' '}
                <em className="hero-rise block text-wine [--motion-delay:175ms]">with presence.</em>
              </h1>
              <div className="hero-rise [--motion-delay:265ms]">
                <p className="mt-6 max-w-[31ch] text-base leading-relaxed text-muted sm:text-lg md:mt-8">
                  From sleek lengths to soft, flowing curls, find a braid style that feels like you.
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4 md:mt-9">
                  <a className="pill bg-wine text-paper hover:bg-wine-light" href="#booking">Book an appointment</a>
                  <a className="inline-link text-wine" href="#styles">Explore styles</a>
                </div>
              </div>
            </div>

            <figure className="relative aspect-[1.02] w-full max-w-[42rem] justify-self-center md:aspect-[1.06]">
              <div className="hero-rise absolute inset-[1%_2%_9%_21%] rounded-t-[49%] border border-bronze/25 [--motion-delay:80ms]" aria-hidden="true" />
              <div className="hero-image absolute inset-[3%_5%_6%_18%] isolate overflow-hidden rounded-t-[48%] bg-coffee shadow-[0_20px_42px_-26px_#412e28a6]">
                <img
                  className="size-full object-cover object-[center_48%]"
                  src={base + heroPhoto}
                  srcSet={`${base}honey-brown-braids-480.jpg 480w, ${base}${heroPhoto} 960w`}
                  sizes="(min-width: 1440px) 520px, (min-width: 768px) 37vw, 75vw"
                  alt={heroPhotoAlt}
                  width="960"
                  height="1280"
                  fetchPriority="high"
                />
              </div>
              <div className="hero-rise absolute inset-[48%_66%_0_0] overflow-hidden border-[clamp(.25rem,.55vw,.55rem)] border-paper bg-coffee shadow-xl [--motion-delay:330ms]">
                <img
                  className="size-full object-cover object-[center_45%]"
                  src={base + bohoPhoto}
                  alt="Close-up of the loose waves in golden-brown boho braids"
                  width="960"
                  height="1280"
                />
              </div>
              <figcaption className="hero-rise absolute inset-x-[38%_5%] bottom-0 hidden text-right text-sm leading-tight text-muted [--motion-delay:365ms] sm:block">
                Honey-brown braids &amp; boho texture
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="bg-ink text-paper" id="styles" aria-labelledby="styles-heading">
          <div className="page-width py-14 sm:py-20 lg:py-24">
            <div className="mb-9 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between" data-reveal>
              <div>
                <p className="section-label text-gold">Braid styles</p>
                <h2 className="section-heading mt-3" id="styles-heading">Explore <em className="text-gold">braid styles.</em></h2>
              </div>
              <p className="max-w-[35ch] text-base leading-relaxed text-paper/75 sm:text-lg">
                See the length, texture, and finish up close. Select a style to see the full photo.
              </p>
            </div>
            <div className="grid gap-x-5 gap-y-9 sm:grid-cols-3 lg:gap-x-8">
              {styles.map((style) => (
                <article className="min-w-0 sm:[&:nth-child(2)]:mt-9 sm:[&:nth-child(3)]:mt-18" key={style.title} data-reveal>
                  <h3>
                    <button
                      type="button"
                      className="group block w-full cursor-pointer text-left"
                      aria-label={`View ${style.title.toLowerCase()}`}
                      aria-haspopup="dialog"
                      onClick={() => setSelectedStyle(style)}
                    >
                      <span className="relative block overflow-hidden rounded-t-[1.25rem] bg-coffee">
                        <img
                          className={`aspect-5/6 w-full object-cover ${style.position} motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-[1.07] motion-safe:group-focus-visible:scale-[1.07]`}
                          src={base + style.photo}
                          alt={style.alt}
                          width="960"
                          height="1280"
                          loading="lazy"
                          decoding="async"
                        />
                      </span>
                      <span className="flex items-center justify-between gap-3 border-b border-paper/20 py-4">
                        <span className="font-display text-[clamp(1.7rem,3.2vw,2.9rem)] leading-none">{style.title}</span>
                        <span className="grid size-9 shrink-0 place-items-center rounded-full border border-paper/30 text-xl leading-none text-gold group-hover:border-gold group-hover:bg-gold group-hover:text-ink motion-safe:transition-colors" aria-hidden="true">+</span>
                      </span>
                    </button>
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-paper/75">{style.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-paper" id="work" aria-labelledby="work-heading">
          <div className="page-width grid items-center gap-8 py-13 sm:gap-10 sm:py-18 md:grid-cols-[1fr_1fr] lg:gap-[10%] lg:py-24">
            <figure className="relative order-2 bg-sand p-3 sm:p-5 md:order-0" data-reveal>
              <img
                className="aspect-6/5 w-full object-cover object-[center_44%]"
                src={base + 'long-straight-braids.jpg'}
                alt="Long straight braids with subtle gold highlights, seen from the back"
                width="960"
                height="1280"
                loading="lazy"
                decoding="async"
              />
            </figure>
            <div data-reveal>
              <p className="section-label text-bronze">From the GodMercy chair</p>
              <h2 className="section-heading mt-3" id="work-heading">Braiding <em className="text-wine">portfolio.</em></h2>
              <p className="mt-5 max-w-[38ch] text-base leading-relaxed text-muted sm:text-lg">
                These long braids pair a dark base with subtle gold highlights. Send Bukola a reference photo with the length and color you have in mind.
              </p>
              <a className="inline-link mt-6 text-wine" href={`sms:${phone}`}>Text Bukola about your look</a>
            </div>
          </div>
        </section>

        <section className="bg-wine text-paper" id="booking" aria-labelledby="booking-heading">
          <div className="page-width flex flex-col items-center gap-6 py-14 text-center sm:py-20" data-reveal>
            <div>
              <p className="section-label text-gold">Appointments</p>
              <h2 className="section-heading mt-3" id="booking-heading">Book a <em className="text-gold">braid appointment.</em></h2>
              <p className="mx-auto mt-5 max-w-[43ch] text-base leading-relaxed text-paper/85 sm:text-lg">Call, text, or email Bukola to talk through your style, get a quote, and find a time.</p>
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              <a className="pill bg-gold text-ink hover:bg-gold-light" href={`tel:${phone}`}>Call {displayPhone}</a>
              <a className="pill border-paper/40 hover:border-gold hover:text-gold" href={`sms:${phone}`}>Text Bukola</a>
            </div>
            <dl className="grid w-full max-w-xl gap-5 border-t border-paper/20 pt-6 sm:grid-cols-2">
              <div>
                <dt className="text-sm font-semibold text-gold">Opening hours</dt>
                <dd className="mt-1.5 text-base text-paper/90">Monday–Saturday, <time dateTime="07:00">7 AM</time>–<time dateTime="19:00">7 PM</time></dd>
              </div>
              <div>
                <dt className="text-sm font-semibold text-gold">Email</dt>
                <dd className="mt-1.5">
                  <a className="text-base wrap-anywhere underline decoration-paper/50 underline-offset-4 hover:text-gold" href={`mailto:${email}`}>{email}</a>
                </dd>
              </div>
            </dl>
          </div>
        </section>
      </main>

      <footer className="bg-paper text-ink">
        <div className="page-width flex flex-wrap items-center justify-between gap-3 py-5">
          <Brand />
          <a className="inline-link text-wine" href={`tel:${phone}`}>{displayPhone}</a>
        </div>
      </footer>

      <dialog
        className="style-dialog fixed inset-0 m-auto max-h-[calc(100%-2rem)] w-[calc(100%-2rem)] max-w-[30rem] overflow-auto rounded-2xl bg-paper p-4 text-ink backdrop:bg-ink/75 sm:p-5"
        ref={dialog}
        aria-labelledby="preview-heading"
        onClose={() => setSelectedStyle(null)}
      >
        <div className="mb-3 flex items-center justify-between gap-3">
          <h2 className="font-display text-3xl sm:text-4xl" id="preview-heading">{selectedStyle?.title}</h2>
          <button className="min-h-11 shrink-0 cursor-pointer rounded-full border border-line px-4 text-sm font-semibold hover:border-wine" type="button" onClick={() => dialog.current?.close()}>
            Close
          </button>
        </div>
        {selectedStyle && (
          <>
            <img className="max-h-[56dvh] w-full rounded-lg bg-sand object-contain" src={base + selectedStyle.photo} alt={selectedStyle.alt} width="960" height="1280" />
            <p className="my-4 text-base text-muted">{selectedStyle.description}</p>
            <a className="pill bg-wine text-paper hover:bg-wine-light" href="#booking" onClick={() => dialog.current?.close()}>Book an appointment</a>
          </>
        )}
      </dialog>
    </>
  )
}

export default App
