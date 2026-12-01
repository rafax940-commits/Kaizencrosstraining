import { useEffect, useState, type ReactNode } from "react"
import muayThaiImage from "./imports/mocoto_sem_textos-3.png"
import boxeImage from "./imports/imagem_2026-10-24_112750860.png"
import jiuJitsuImage from "./imports/imagem_2026-10-24_112921971.png"
import crossImage from "./imports/imagem_2026-10-24_113126613.png"

const message =
  "Ol%C3%A1%21%20Conheci%20a%20Academia%20Kaizen%20pelo%20site%20e%20gostaria%20de%20saber%20mais%20sobre%20modalidades%2C%20hor%C3%A1rios%20e%20valores."
const whatsapp = `https://wa.me/5511953304875?text=${message}`
const instagram = "https://www.instagram.com/kaizen_crosselutas/"
const maps =
  "https://www.google.com/maps/search/?api=1&query=Alameda+S%C3%A3o+Caetano%2C+1397%2C+Santo+Andr%C3%A9%2C+SP"

type IconName = "arrow" | "check" | "close" | "instagram" | "map" | "menu" | "phone" | "shield" | "spark" | "target" | "whatsapp"

function Icon({ name, size = 20 }: { name: IconName size?: number }) {
  const icons: Record<IconName, ReactNode> = {
    arrow: (
      <>
        <path d="M5 12h14" />
        <path d="m13 6 6 6-6 6" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
    close: (
      <>
        <path d="m6 6 12 12" />
        <path d="M18 6 6 18" />
      </>
    ),
    instagram: (
      <>
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <path d="M17.7 6.3h.01" />
      </>
    ),
    map: (
      <>
        <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
    menu: (
      <>
        <path d="M4 7h16M4 12h16M4 17h16" />
      </>
    ),
    phone: (
      <path d="M21 16.5v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 1.1 3.8a2 2 0 0 1 2-2.2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.4 2.1L7.1 9.6a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c1 .3 1.9.6 2.9.7a2 2 0 0 1 1.6 1.9Z" />
    ),
    shield: (
      <>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
    spark: (
      <path d="m12 2 1.5 6.5L20 10l-6.5 1.5L12 18l-1.5-6.5L4 10l6.5-1.5L12 2Z" />
    ),
    target: (
      <>
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="12" cy="12" r="1" />
      </>
    ),
    whatsapp: (
      <>
        <path d="M20.5 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20l1.2-4.6a8.5 8.5 0 1 1 16.3-3.9Z" />
        <path d="M8.3 7.8c.3-.4.5-.4.8-.3h.4c.2 0 .4.1.5.5l.7 1.7c.1.3 0 .5-.2.7l-.6.7c-.2.2-.2.4 0 .7.4.8 1.1 1.5 1.8 2 .8.5 1.5.7 1.8.8.3.1.5 0 .7-.2l.8-1c.2-.3.5-.3.7-.2l1.7.8c.3.2.5.2.5.4.1.2.1 1-.2 1.7-.3.7-1.5 1.3-2.1 1.4-.6.1-1.4.1-2.3-.2-.5-.2-1.2-.4-2.1-.9-.4-.2-3-1.8-4.2-4.1C6 10 7.1 8.4 7.5 8c.2-.2.5-.3.8-.2Z" />
      </>
    ),
  }
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {icons[name]}
    </svg>
  )
}

function Logo() {
  return (
    <a className="logo" href="#inicio" aria-label="Academia Kaizen — início">
      <span
        className="logo-mark"
        aria-hidden="true"
        style={{
          width: '4rem',
          height: '4rem',
          overflow: 'hidden',
          borderRadius: '50%',
          background: 'var(--white)',
          transform: 'none',
        }}
      >
        <img
          src="/kaizen-logo.png"
          alt=""
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: 'scale(1.22)',
          }}
        />
      </span>
      <span>
        <strong>KAIZEN</strong>
        <small>CROSS & LUTAS</small>
      </span>
    </a>
  )
}

function Eyebrow({
  children,
  dark = false,
}: {
  children: ReactNode
  dark?: boolean
}) {
  return (
    <p className={`eyebrow ${dark ? "eyebrow-dark" : ""}`}>
      <i />
      {children}
    </p>
  )
}

const modalities = [
  {
    name: "Jiu-jítsu",
    description:
      "Técnica, estratégia e controle para fortalecer corpo, mente e autoconfiança.",
    image: jiuJitsuImage,
  },
  {
    name: "Muay Thai",
    description:
      "Condicionamento intenso, coordenação e disciplina na arte das oito armas.",
    image:
      muayThaiImage,
  },
  {
    name: "Boxe",
    description:
      "Agilidade, precisão e resistência em treinos que elevam sua potência física e mental.",
    image:
      boxeImage,
  },
  {
    name: "Cross Kaizen",
    description:
      "Movimentos funcionais, alta intensidade e espírito de equipe para superar seus limites.",
    image:
      crossImage,
  },
]

const values = [
  ["target", "Disciplina", "Constância transforma esforço em resultado."],
  ["shield", "Saúde", "Treino para uma vida mais forte e equilibrada."],
  ["spark", "Evolução", "Um passo melhor a cada treino, todos os dias."],
] as const

export default function App() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 36)
    update()
    window.addEventListener("scroll", update, { passive: true })
    return () => window.removeEventListener("scroll", update)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [open])

  return (
    <>
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>
      <header className={scrolled ? "header scrolled" : "header"}>
        <div className="wrap header-inner">
          <Logo />
          <nav className="desktop-nav" aria-label="Navegação principal">
            <a href="#sobre">Sobre</a>
            <a href="#modalidades">Modalidades</a>
            <a href="#estrutura">Estrutura</a>
            <a href="#localizacao">Localização</a>
          </nav>
          <a
            className="button gold header-button"
            href={whatsapp}
            target="_blank"
            rel="noreferrer"
          >
            Aula experimental <Icon name="arrow" size={17} />
          </a>
          <button
            className="menu-button"
            type="button"
            aria-expanded={open}
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            onClick={() => setOpen(!open)}
          >
            <Icon name={open ? "close" : "menu"} size={25} />
          </button>
        </div>
      </header>

      <aside
        className={open ? "mobile-menu open" : "mobile-menu"}
        aria-hidden={!open}
      >
        <nav>
          {[
            ["Início", "#inicio"],
            ["Sobre", "#sobre"],
            ["Modalidades", "#modalidades"],
            ["Estrutura", "#estrutura"],
            ["Localização", "#localizacao"],
          ].map(([label, href], index) => (
            <a href={href} key={href} onClick={() => setOpen(false)}>
              <small>0{index + 1}</small>
              {label}
            </a>
          ))}
        </nav>
        <a
          className="button gold"
          href={whatsapp}
          target="_blank"
          rel="noreferrer"
        >
          Falar no WhatsApp <Icon name="whatsapp" />
        </a>
      </aside>

      <main id="conteudo">
        <section className="hero" id="inicio">
          <div className="hero-bg" aria-hidden="true" />
          <div className="hero-shade" aria-hidden="true" />
          <div className="wrap hero-content">
            <Eyebrow>Academia em Santo André</Eyebrow>
            <h1>
              Supere seus limites.
              <span>Evolua todos os dias.</span>
            </h1>
            <p>
              A cada treino, uma decisão: ser mais forte, mais disciplinado e
              melhor do que ontem.
            </p>
            <div className="hero-actions">
              <a
                className="button gold"
                href={whatsapp}
                target="_blank"
                rel="noreferrer"
              >
                Quero começar <Icon name="arrow" />
              </a>
              <a className="button outline" href="#modalidades">
                Conheça as modalidades
              </a>
            </div>
          </div>
          <div className="hero-bottom">
            <div className="wrap">
              <div>
                <Icon name="map" size={18} />
                <span>
                  <small>Localização</small>Santo André, SP
                </span>
              </div>
              <div>
                <Icon name="spark" size={18} />
                <span>
                  <small>Nosso compromisso</small>Sua melhor versão
                </span>
              </div>
              <a href="#sobre">Explore ↓</a>
            </div>
          </div>
        </section>

        <section className="about" id="sobre">
          <div className="wrap about-grid">
            <div>
              <Eyebrow dark>Filosofia Kaizen</Eyebrow>
              <h2>
                Melhoria contínua.
                <span>Dentro e fora do treino.</span>
              </h2>
            </div>
            <div className="about-copy">
              <strong>
                Kaizen significa evoluir todos os dias — com propósito,
                disciplina e respeito pelo processo.
              </strong>
              <p>
                Não importa de onde você começa. O que importa é escolher
                avançar. Construímos um ambiente para desenvolver força,
                técnica, saúde e confiança, no seu ritmo e sem atalhos.
              </p>
              <a
                className="text-link"
                href={whatsapp}
                target="_blank"
                rel="noreferrer"
              >
                Dê o primeiro passo <Icon name="arrow" />
              </a>
            </div>
          </div>
          <div className="wrap values">
            {values.map(([icon, title, text], index) => (
              <article key={title}>
                <small>0{index + 1}</small>
                <div className="value-icon">
                  <Icon name={icon} size={25} />
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="modalities" id="modalidades">
          <div className="wrap">
            <div className="section-head">
              <div>
                <Eyebrow>Encontre seu desafio</Eyebrow>
                <h2>
                  Uma academia.
                  <span>Muitas formas de evoluir.</span>
                </h2>
              </div>
              <p>
                Escolha a modalidade que combina com seus objetivos e comece uma
                nova fase.
              </p>
            </div>
            <div className="cards">
              {modalities.map((item, index) => (
                <article className="modality-card" key={item.name}>
                  <img
                    className={index === 0 ? "modality-image-sticky" : undefined}
                    src={item.image}
                    alt={
                      index === 0
                        ? "Emblema Kaizen Jiu Saves com samurai"
                        : `Treino ilustrativo de ${item.name}`
                    }
                    loading="lazy"
                  />
                  <div className="card-shade" />
                  <small>0{index + 1}</small>
                  <div className="card-content">
                    <p className="availability">
                      <i /> Consulte disponibilidade
                    </p>
                    <h3>{item.name}</h3>
                    <p>{item.description}</p>
                    <a href={whatsapp} target="_blank" rel="noreferrer">
                      Saber mais <Icon name="arrow" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
            <div className="notice">
              <Icon name="check" />
              <p>
                Modalidades apresentadas conforme informações recebidas.{" "}
                <strong>Confirme turmas, níveis e disponibilidade</strong>{" "}
                diretamente com a equipe antes de visitar.
              </p>
            </div>
          </div>
        </section>

        <section className="experience" id="estrutura">
          <div className="wrap">
            <div className="section-head dark">
              <div>
                <Eyebrow dark>Energia que transforma</Eyebrow>
                <h2>
                  Entre no ritmo.
                  <span>Sinta a evolução.</span>
                </h2>
              </div>
              <p>
                Treino de verdade, energia coletiva e foco total em se tornar
                melhor a cada sessão.
              </p>
            </div>
            <p className="gallery-caption">
              Materiais oficiais fornecidos pela Academia Kaizen.
            </p>
          </div>
        </section>

        <section className="instagram">
          <div className="instagram-bg" aria-hidden="true" />
          <div className="wrap instagram-inner">
            <div className="instagram-icon">
              <Icon name="instagram" size={30} />
            </div>
            <div>
              <Eyebrow>Acompanhe nossa rotina</Eyebrow>
              <h2>
                Treinos. Evolução.
                <span>Comunidade.</span>
              </h2>
              <a href={instagram} target="_blank" rel="noreferrer">
                @kaizen_crosselutas
              </a>
            </div>
            <a
              className="button light"
              href={instagram}
              target="_blank"
              rel="noreferrer"
            >
              Seguir no Instagram <Icon name="instagram" />
            </a>
          </div>
        </section>

        <section className="location" id="localizacao">
          <div className="wrap location-grid">
            <div>
              <Eyebrow dark>Estamos perto de você</Eyebrow>
              <h2>
                Seu próximo passo
                <span>começa aqui.</span>
              </h2>
              <div className="address">
                <span>
                  <Icon name="map" />
                </span>
                <div>
                  <small>Endereço informado</small>
                  <address>
                    Alameda São Caetano, 1397
                    <br />
                    Santo André — SP
                  </address>
                </div>
              </div>
              <p className="address-note">
                Confirme o endereço e as orientações de chegada diretamente com
                a equipe antes da visita.
              </p>
              <div className="location-actions">
                <a
                  className="button black"
                  href={maps}
                  target="_blank"
                  rel="noreferrer"
                >
                  Como chegar <Icon name="arrow" />
                </a>
                <a
                  className="button dark-outline"
                  href={whatsapp}
                  target="_blank"
                  rel="noreferrer"
                >
                  Falar com a equipe
                </a>
              </div>
            </div>
            <div className="map">
              <iframe
                title="Mapa da Academia Kaizen em Santo André"
                src="https://www.google.com/maps?q=Alameda%20S%C3%A3o%20Caetano%2C%201397%2C%20Santo%20Andr%C3%A9%2C%20SP&z=16&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="map-tag">
                <span className="logo-mark">K</span>
                <p>
                  <strong>Academia Kaizen</strong>Santo André, SP
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="final-cta">
          <div className="wrap">
            <div>
              <Eyebrow>Comece agora</Eyebrow>
              <h2>A sua evolução não pode esperar.</h2>
            </div>
            <div>
              <p>
                Fale com a equipe, tire suas dúvidas e descubra a melhor
                modalidade para você.
              </p>
              <a
                className="button gold"
                href={whatsapp}
                target="_blank"
                rel="noreferrer"
              >
                Quero conhecer a Kaizen <Icon name="whatsapp" />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap footer-grid">
          <div className="footer-brand">
            <Logo />
            <p>Disciplina, força e evolução. Todos os dias.</p>
            <div>
              <a
                href={instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram da Academia Kaizen"
              >
                <Icon name="instagram" />
              </a>
              <a
                href={whatsapp}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp da Academia Kaizen"
              >
                <Icon name="whatsapp" />
              </a>
            </div>
          </div>
          <div className="footer-column">
            <h3>Navegação</h3>
            <a href="#inicio">Início</a>
            <a href="#sobre">Sobre</a>
            <a href="#modalidades">Modalidades</a>
            <a href="#estrutura">Estrutura</a>
          </div>
          <div className="footer-column">
            <h3>Contato</h3>
            <a href={whatsapp} target="_blank" rel="noreferrer">
              <Icon name="phone" size={16} /> +55 11 95330-4875
            </a>
            <a href={instagram} target="_blank" rel="noreferrer">
              <Icon name="instagram" size={16} /> @kaizen_crosselutas
            </a>
          </div>
          <div className="footer-column">
            <h3>Endereço</h3>
            <a href={maps} target="_blank" rel="noreferrer">
              <Icon name="map" size={17} /> Alameda São Caetano, 1397
              <br />
              Santo André — SP
            </a>
          </div>
        </div>
        <div className="wrap copyright">
          <span>
            © {new Date().getFullYear()} Academia Kaizen. Todos os direitos
            reservados.
          </span>
          <span>Kaizen Cross & Lutas</span>
        </div>
      </footer>

      <a
        className="floating"
        href={whatsapp}
        target="_blank"
        rel="noreferrer"
        aria-label="Fale com a Academia Kaizen pelo WhatsApp"
      >
        <span>Fale conosco</span>
        <Icon name="whatsapp" size={27} />
      </a>
    </>
  )
}
