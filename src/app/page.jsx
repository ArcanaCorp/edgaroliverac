import Image from "next/image";
import { ArrowUpRight, MessageCircle, TrendingUp, BriefcaseBusiness, GraduationCap, Building2, ChevronRight } from "lucide-react";
import { IconBrandFacebook, IconBrandInstagram } from "@tabler/icons-react";
import CurrentYear from "@/component/CurrentYear";

const whatsappUrl = "https://wa.me/51952685055?text=" + encodeURIComponent("Hola Edgar, vi tu página web y me gustaría conocer más sobre tus proyectos y oportunidades.");

const areas = [
    { number: "01", icon: TrendingUp, title: "Inversiones", description: "Contenidos y recursos para acercarte al mundo de las inversiones con mayor información y criterio." },
    { number: "02", icon: BriefcaseBusiness, title: "Negocios y oportunidades", description: "Ideas, proyectos y alternativas para desarrollar tu visión empresarial." },
    { number: "03", icon: GraduationCap, title: "Formación y ventas", description: "Contenido sobre venta orgánica, comunicación y herramientas para impulsar tus proyectos." },
    { number: "04", icon: Building2, title: "Proyectos", description: "Conoce iniciativas y propuestas de distintos sectores que vale la pena explorar." }
];

export default function Page() {

    const year = new Date().getFullYear();

    return (
        <main>
            <header className="site-header">
                <a className="wordmark" href="#inicio" aria-label="Edgar Olivera, inicio"><span className="wordmark-mark">EO</span><span>EDGAR OLIVERA<span className="wordmark-dot">.</span></span></a>
                <nav className="desktop-nav" aria-label="Navegación principal"><a href="#sobre-mi">Sobre mí</a><a href="#oportunidades">Áreas de interés</a><a href="#contacto">Contacto</a></nav>
                <a className="header-cta" href={whatsappUrl} target="_blank" rel="noreferrer">Conversemos <ArrowUpRight size={16} /></a>
            </header>

            <section className="hero" id="inicio">
                <div className="hero-noise" />
                <div className="hero-copy">
                <div className="eyebrow"><span className="eyebrow-line" /> NEGOCIOS · INVERSIÓN · PROPÓSITO</div>
                <h1>Las grandes<br />oportunidades<br /><em>comienzan</em> con<br />una decisión.</h1>
                <p className="hero-description">Ideas, conocimiento y oportunidades para quienes buscan construir su propio camino.</p>
                <div className="hero-actions">
                    <a className="button button-primary" href={whatsappUrl} target="_blank" rel="noreferrer">Hablemos por WhatsApp <ArrowUpRight size={18} /></a>
                    <a className="text-link" href="#sobre-mi">Conoce mi enfoque <ChevronRight size={16} /></a>
                </div>
                <div className="hero-footnote"><span className="pulse-dot" /> CONECTANDO IDEAS CON OPORTUNIDADES</div>
                </div>
                <div className="hero-visual">
                <div className="portrait-frame"><Image src="/person.png" alt="Edgar Olivera" fill priority sizes="(max-width: 800px) 82vw, 45vw" className="portrait-image" /><div className="portrait-overlay" /></div>
                <div className="portrait-caption"><span className="caption-index">01 / 04</span><span className="caption-name">EDGAR OLIVERA</span><span className="caption-role">EMPRENDIMIENTO &amp; OPORTUNIDADES</span></div>
                <div className="hero-stamp"><span>INVIERTE</span><strong>EN</strong><span>LIBERTAD</span><i>✳</i></div>
                <div className="hero-side-label">VISIÓN · ACCIÓN · CRECIMIENTO</div>
                </div>
                <div className="hero-bottom-line"><span>01 — INICIO</span><span>JUNTA VISIÓN Y ACCIÓN</span><span>↓</span></div>
            </section>

            <section className="intro-section" id="sobre-mi">
                <div className="section-kicker">01 / SOBRE MÍ</div>
                <div className="intro-content">
                <p className="intro-overline">EMPRENDER ES UNA FORMA DE VER EL MUNDO.</p>
                <h2>Creo en el poder de las ideas para <span>crear nuevas posibilidades.</span></h2>
                <div className="intro-bottom"><p>Comparto experiencias, contenidos y oportunidades relacionadas con los negocios, las inversiones y el desarrollo personal. Mi propósito es conectar a más personas con información e iniciativas que les permitan explorar nuevos caminos.</p><a className="circle-link" href={whatsappUrl} target="_blank" rel="noreferrer" aria-label="Contactar a Edgar por WhatsApp"><ArrowUpRight size={25} /></a></div>
                </div>
            </section>

            <section className="areas-section" id="oportunidades">
                <div className="areas-heading"><div><div className="section-kicker">02 / EXPLORA</div><h2>Ideas que abren<br /><em>posibilidades.</em></h2></div><p>Un espacio para conocer distintas líneas de contenido, proyectos y oportunidades.</p></div>
                <div className="areas-grid">
                {areas.map((area) => { const Icon = area.icon; return (
                    <article className="area-card" key={area.number}>
                    <div className="area-card-top"><span>{area.number}</span><Icon size={23} strokeWidth={1.4} /></div>
                    <h3>{area.title}</h3><p>{area.description}</p>
                    <a href={whatsappUrl} target="_blank" rel="noreferrer" aria-label={`Consultar sobre ${area.title}`}><span>CONSULTAR</span><ArrowUpRight size={17} /></a>
                    </article>
                ); })}
                </div>
            </section>

            <section className="quote-section"><div className="quote-mark">“</div><p>La libertad se construye con visión, aprendizaje y acción.</p><span>UNA IDEA PARA LLEVAR CONTIGO</span></section>

            <section className="contact-section" id="contacto">
                <div className="contact-orbit orbit-one" /><div className="contact-orbit orbit-two" />
                <div className="section-kicker">03 / HABLEMOS</div>
                <p className="contact-overline">¿TIENES UNA IDEA O QUIERES CONOCER MÁS?</p>
                <h2>La próxima<br /><em>conversación</em><br />puede abrir una puerta.</h2>
                <a className="button button-light" href={whatsappUrl} target="_blank" rel="noreferrer"><MessageCircle size={19} /> Escríbeme por WhatsApp <ArrowUpRight size={18} /></a>
                <div className="social-links">
                <a href="https://www.instagram.com/edgaroliverac" target="_blank" rel="noreferrer"><IconBrandInstagram size={16} strokeWidth={1.5} /> Instagram <ArrowUpRight size={14} /></a>
                <a href="https://www.facebook.com/EDGAR.OLIVERA.INVERSIONESS/" target="_blank" rel="noreferrer"><IconBrandFacebook size={16} strokeWidth={1.5} /> Facebook <ArrowUpRight size={14} /></a>
                </div>
            </section>

            <footer className="site-footer">
                <a className="wordmark footer-wordmark" href="#inicio"><span className="wordmark-mark">EO</span><span>EDGAR OLIVERA<span className="wordmark-dot">.</span></span></a>
                <span className="footer-note">NEGOCIOS · INVERSIÓN · PROPÓSITO</span>
                <span className="copyright">© <CurrentYear/> Edgar Olivera. Todos los derechos reservados.</span>
            </footer>
            <a className="whatsapp-float" href={whatsappUrl} target="_blank" rel="noreferrer" aria-label="Abrir WhatsApp para contactar a Edgar"><MessageCircle size={25} /><span>Hablemos</span></a>
            <p className="disclaimer">El contenido de este sitio es informativo. Toda decisión de inversión requiere evaluación independiente; no se garantizan resultados ni rentabilidades.</p>
        </main>
    );
}
