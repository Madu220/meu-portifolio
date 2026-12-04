
import { useState } from "react";

import {
  ArrowUpRight,
  Code2,
  Palette,
  Mail,
  Menu,
  X,
  Sparkles,
  Heart,
  ExternalLink,
  GraduationCap,
  Languages,
  Target,
  BriefcaseBusiness,
  UserRound,
  Download,
  Lightbulb
} from "lucide-react";

import minhaFoto from "./assets/minha-foto.png";

// PROJETOS
const projects = [
  {
    number: "01",
    name: "Nexa SENAI",
    type: "Plataforma de networking",
    description:
      "Plataforma que aproxima alunos e empresas, permitindo apresentar portfólios e divulgar oportunidades de estágio.",
    technologies: ["HTML", "CSS", "JavaScript"],
    style: "nexa",
    image: "/projetos/nexa.png",
    siteUrl: "https://nexa-nkp1.onrender.com",
    githubUrl: "https://github.com/lucassf2008/nexa"
  },
  {
    number: "02",
    name: "Channel 67",
    type: "Plataforma de jogos",
    description:
      "Plataforma de jogos para navegador com identidade visual divertida e inspirada nas estéticas dos anos 2000 e 2010.",
    technologies: ["HTML", "CSS", "JavaScript"],
    style: "channel",
    image: "/projetos/channel67.png",
    siteUrl: "https://madu220.github.io/Channel-67/",
    githubUrl: "https://github.com/Madu220/Channel-67"
  },
  {
    number: "03",
    name: "Aura Fashion",
    type: "Moda e estilo",
    description:
      "Projeto de moda com identidade visual feminina e moderna, pensado para apresentar conteúdos do universo fashion.",
    technologies: ["Figma", "HTML", "CSS"],
    style: "aura",
    image: "/projetos/aura-fashion.png",
    siteUrl: "https://madu220.github.io/Aura-Fashion/",
    githubUrl: "https://github.com/Madu220/Aura-Fashion"
  },
  {
    number: "04",
    name: "Lume Beauty",
    type: "Loja virtual de beleza",
    description:
      "Loja online de maquiagem com foco na apresentação dos produtos, organização das categorias e experiência de navegação.",
    technologies: ["HTML", "CSS", "JavaScript"],
    style: "lume",
    image: "/projetos/lume-beauty.png",
    siteUrl: "https://madu220.github.io/Lume-Beauty/",
    githubUrl: "https://github.com/Madu220/Lume-Beauty"
  }
];

// HABILIDADES TÉCNICAS
const hardSkills = [
  "HTML",
  "CSS",
  "JavaScript",
  "React (em aprendizado)",
  "Figma",
  "Visual Studio Code",
  "SQL e banco de dados"
];

// HABILIDADES PESSOAIS
const softSkills = [
  "Criatividade",
  "Organização",
  "Trabalho em equipe",
  "Comunicação",
  "Persistência",
  "Curiosidade",
  "Facilidade para aprender"
];

// FERRAMENTAS
const tools = [
  "Visual Studio Code",
  "Figma",
  "GitHub",
  "Trello",
  "Git"
];

// CARD DE PROJETO
function ProjectCard({ project }) {
  const site = project.siteUrl.startsWith("http");
  const code = project.githubUrl.startsWith("http");

  return (
    <article className="project-card">

      <div className={`project-cover ${project.style}`}>

        <span className="project-number">
          {project.number}
        </span>

        <img
          src={project.image}
          alt={`Imagem do projeto ${project.name}`}
          className="project-image"
        />

        <span className="cover-spark">✧</span>

      </div>

      <div className="project-info">

        <span className="project-type">
          {project.type}
        </span>

        <h3>{project.name}</h3>

        <p>{project.description}</p>

        <div className="tags">
          {project.technologies.map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>

        <div className="project-buttons">

          {site && (
            <a
              className="project-link"
              href={project.siteUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Ver projeto
              <ArrowUpRight size={15} />
            </a>
          )}

          {code && (
            <a
              className="project-link"
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Ver código
              <Code2 size={15} />
            </a>
          )}

        </div>

      </div>

    </article>
  );
}

// APP PRINCIPAL
export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>

      {/* CABEÇALHO */}
      <header className="header">

        <a
          className="logo"
          href="#inicio"
          onClick={closeMenu}
        >
          <span className="logo-mark">Maria Eduarda</span>

          
        </a>

        <button
          className="menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Abrir menu"
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>

        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          <a href="#inicio" onClick={closeMenu}>Início</a>
          <a href="#sobre" onClick={closeMenu}>Sobre mim</a>
          <a href="#formacao" onClick={closeMenu}>Formação</a>
          <a href="#habilidades" onClick={closeMenu}>Habilidades</a>
          <a href="#projetos" onClick={closeMenu}>Projetos</a>
          <a href="#contato" onClick={closeMenu}>Contato</a>
        </nav>

      </header>

      <main>

        {/* INÍCIO */}
        <section className="hero section-wrap" id="inicio">

          <div className="hero-copy">

            <span className="eyebrow">
              <span className="eyebrow-line" />
              OLÁ, SEJA BEM-VINDO(A)!
            </span>

            <h1>
              Olá, eu sou
              <br />
              <span>Maria Eduarda.</span>
            </h1>

            <h2>
              Estudante de Desenvolvimento de Sistemas.
            </h2>

            <p>
              Tenho interesse em desenvolvimento Front-End
              e UI/UX Design. Gosto de transformar ideias
              em experiências digitais criativas e funcionais.
            </p>

            <div className="hero-actions">

              <a className="button button-primary" href="#projetos">
                Conheça meus projetos
                <ArrowUpRight size={16} />
              </a>

              <a className="button button-light" href="#sobre">
                Sobre mim
              </a>

            </div>

            <div className="hero-note">
              <Sparkles size={14} />
              Criatividade, tecnologia e aprendizado constante.
            </div>

          </div>

          <div className="foto-perfil">
            <img
              src={minhaFoto}
              alt="Foto de Maria Eduarda"
            />
          </div>

        </section>

        {/* SOBRE MIM */}
        <section className="about section-wrap" id="sobre">

          <div className="section-heading">

            <span className="eyebrow">
              <span className="eyebrow-line" />
              UM POUCO SOBRE MIM
            </span>

            <h2>
              Muito prazer,
              <br />
              sou eu!
            </h2>

            <p>
              TECNOLOGIA, CRIATIVIDADE E NOVAS POSSIBILIDADES.
            </p>

          </div>

          <div className="about-content">

            <span className="quote-mark">“</span>

            <h3>Conheça um pouco da minha história</h3>

            <p>
              Sou estudante de Desenvolvimento de Sistemas
              e tenho interesse em tecnologia, programação
              e criação de interfaces. Durante minha formação,
              venho desenvolvendo projetos que me ajudam
              a colocar em prática meus conhecimentos.
              Gosto de explorar novas ideias, aprender
              tecnologias e transformar conceitos em
              soluções digitais.
            </p>

            <div className="about-highlight">
              <Heart size={16} />
              Sempre buscando aprender e evoluir.
            </div>

          </div>

        </section>

        {/* OBJETIVO PROFISSIONAL */}
        <section className="vision-section section-wrap">

          <div className="section-title">
            <span className="eyebrow">
              <span className="eyebrow-line" />
              MEU CAMINHO PROFISSIONAL
            </span>

            <h2>Onde quero chegar.</h2>
          </div>

          <div className="vision-grid">

            <article className="vision-card">
              <div className="vision-icon">
                <Target size={22} />
              </div>

              <h3>Objetivo profissional</h3>

              <p>
                Busco uma oportunidade para desenvolver
                minhas habilidades na área de tecnologia,
                especialmente em desenvolvimento Front-End
                e criação de interfaces, contribuindo com
                dedicação e vontade de aprender.
              </p>
            </article>

            <article className="vision-card">
              <div className="vision-icon">
                <Lightbulb size={22} />
              </div>

              <h3>Minha visão de futuro</h3>

              <p>
                Quero continuar aprendendo, aprimorar meus
                conhecimentos em programação e design,
                conhecer novas tecnologias e construir
                uma carreira na área de desenvolvimento
                de sistemas.
              </p>
            </article>

          </div>

        </section>

        {/* FORMAÇÃO */}
        <section className="education-section" id="formacao">

          <div className="section-wrap">

            <div className="section-title">
              <span className="eyebrow">
                <span className="eyebrow-line" />
                MINHA FORMAÇÃO
              </span>

              <h2>Aprendizado e desenvolvimento.</h2>
            </div>

            <article className="education-card">

              <div className="education-icon">
                <GraduationCap size={25} />
              </div>

              <div className="education-info">

                <span className="education-status">
                  EM ANDAMENTO
                </span>

                <h3>
                  Técnico em Desenvolvimento de Sistemas
                </h3>

                <p>
                  Formação voltada à programação,
                  desenvolvimento de aplicações, banco
                  de dados, lógica computacional e criação
                  de soluções tecnológicas.
                </p>

                <div className="education-details">
                  <span>Instituição: [SENAI]</span>
                  <span>Período: [2025 – 2026]</span>
                </div>

              </div>

            </article>

          </div>

        </section>

        {/* HABILIDADES */}
        <section className="skills-section" id="habilidades">

          <div className="section-wrap">

            <div className="section-title">

              <span className="eyebrow">
                <span className="eyebrow-line" />
                MINHAS HABILIDADES
              </span>

              <h2>O que compõe meu repertório.</h2>

            </div>

            <div className="skills-grid">

              <article className="skill-card hard-card">

                <div className="skill-card-title">
                  <div>
                    <Code2 size={18} />
                    <h3>Hard Skills</h3>
                  </div>
                  <span>01</span>
                </div>

                <p>Conhecimentos técnicos</p>

                <ul>
                  {hardSkills.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>

              </article>

              <article className="skill-card soft-card">

                <div className="skill-card-title">
                  <div>
                    <Palette size={18} />
                    <h3>Soft Skills</h3>
                  </div>
                  <span>02</span>
                </div>

                <p>Habilidades pessoais</p>

                <ul>
                  {softSkills.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>

              </article>

            </div>

            {/* FERRAMENTAS */}
            <div className="tools-area">

              <h3>Ferramentas que utilizo</h3>

              <div className="tools-list">
                {tools.map((tool) => (
                  <span key={tool}>{tool}</span>
                ))}
              </div>

            </div>

          </div>

        </section>

        {/* IDIOMAS */}
        <section className="languages-section section-wrap">

          <div className="section-title">

            <span className="eyebrow">
              <span className="eyebrow-line" />
              COMUNICAÇÃO
            </span>

            <h2>Idiomas.</h2>

          </div>

          <div className="language-card">

            <div className="language-icon">
              <Languages size={23} />
            </div>

            <div className="language-info">
              <h3>Português</h3>
              <p>Informe seu nível de proficiência</p>
            </div>

            <span className="language-level">
              [Nativo]
            </span>

          </div>

          <div className="language-card">

            <div className="language-icon">
              <Languages size={23} />
            </div>

            <div className="language-info">
              <h3>Inglês</h3>
              <p>Informe seu nível de proficiência</p>
            </div>

            <span className="language-level">
              [Básico]
            </span>

          </div>

        </section>

        {/* PROJETOS */}
        <section className="projects section-wrap" id="projetos">

          <div className="section-title projects-title">

            <div>
              <span className="eyebrow">
                <span className="eyebrow-line" />
                MEUS PROJETOS
              </span>

              <h2>Ideias que ganham forma.</h2>
            </div>

            <span className="project-count">
              04 PROJETOS
            </span>

          </div>

          <div className="project-grid">

            {projects.map((project) => (
              <ProjectCard
                key={project.name}
                project={project}
              />
            ))}

          </div>

        </section>

        {/* CONTATO */}
        <section className="contact" id="contato">

          <div className="section-wrap contact-inner">

            <div className="contact-copy">

              <span className="eyebrow eyebrow-light">
                <span className="eyebrow-line" />
                VAMOS CONVERSAR?
              </span>

              <h2>
                Vamos
                <br />
                conversar?
              </h2>

              <p>
                Estou aberta a aprender, trocar ideias
                e conhecer novas oportunidades.
              </p>

            </div>

            <div className="contact-links">

              <h3>Entre em contato</h3>

              <a href="mailto:SEUEMAIL@EMAIL.COM">
                <span>
                  <Mail size={17} />
                  E-mail
                </span>
                <ArrowUpRight size={17} />
              </a>

              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>
                  <ExternalLink size={17} />
                  LinkedIn
                </span>
                <ExternalLink size={16} />
              </a>

              <a
                href="https://github.com/Madu220"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>
                  <Code2 size={17} />
                  GitHub
                </span>
                <ExternalLink size={16} />
              </a>

            </div>

          </div>

          {/* RODAPÉ */}
          <footer className="footer section-wrap">

            <span>
              meu portfólio
              <span className="logo-dot">.</span>
            </span>

            <span>
              © 2026 — Feito com criatividade e dedicação.
            </span>

          </footer>

        </section>

      </main>

    </>
  );
}
