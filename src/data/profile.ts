/**
 * Fonte única de verdade do currículo vivo.
 * Todo o conteúdo do site (home + /cv) é derivado daqui.
 */

export type Accent = "brand" | "tech";

export interface ContactLink {
  id: "linkedin" | "github" | "email" | "whatsapp";
  label: string;
  value: string;
  href: string;
  external?: boolean;
}

export type StackCategory = "fullstack" | "devops" | "dados" | "praticas";

export interface StackItem {
  name: string;
  category: StackCategory;
  accent: Accent;
  note: string;
}

export interface ExperienceFacet {
  id: string;
  label: string;
  bullets: string[];
  tags: string[];
}

export interface Experience {
  id: string;
  role: string;
  period: string;
  current?: boolean;
  kind: "Empresa" | "Freelance";
  summary: string;
  facets: ExperienceFacet[];
  highlight?: string;
}

export interface EducationItem {
  title: string;
  org?: string;
  period: string;
  status: "Concluído" | "Em andamento" | "Em estudo";
  accent: Accent;
  description: string;
}

export interface Pillar {
  title: string;
  accent: Accent;
  description: string;
}

export const profile = {
  name: "Guilherme Padovine",
  firstName: "Guilherme",
  lastName: "Padovine",
  handle: "GuiPadoDevs",
  monogram: "GPD",
  role: "Desenvolvedor Fullstack & DevOps",
  location: "Brasil · UTC−3",
  headline:
    "Engenharia de software de ponta a ponta — do código à infraestrutura em produção.",
  summary:
    "Desenvolvedor Fullstack e DevOps com forte atuação em engenharia de software, resolução de problemas e automação de processos. Movido por aprendizado contínuo e com foco em comunicação clara, equipes e liderança.",
  languages: [{ name: "Inglês", level: "Avançado" }],
} as const;

export const contacts: ContactLink[] = [
  {
    id: "linkedin",
    label: "LinkedIn",
    value: "in/guilherme-padovine",
    href: "https://www.linkedin.com/in/guilherme-padovine-9184a820a",
    external: true,
  },
  {
    id: "github",
    label: "GitHub",
    value: "GuiPadoDevs",
    href: "https://github.com/GuiPadoDevs",
    external: true,
  },
  {
    id: "email",
    label: "E-mail",
    value: "guipadocastro@gmail.com",
    href: "mailto:guipadocastro@gmail.com",
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    value: "+55 (14) 98812-8128",
    href: "https://wa.me/5514988128128",
    external: true,
  },
];

export const contactById = (id: ContactLink["id"]) =>
  contacts.find((c) => c.id === id)!;

export const pillars: Pillar[] = [
  {
    title: "Engenharia de Software",
    accent: "tech",
    description:
      "Aplicações fullstack com .NET (C#), Vue.js, React e Node.js, guiadas por Clean Code, SOLID e testes.",
  },
  {
    title: "Problemas & Automação",
    accent: "tech",
    description:
      "Transformo processos manuais em pipelines, scripts e sistemas — de automações em Python a CI/CD completo.",
  },
  {
    title: "Aprendizado Contínuo",
    accent: "brand",
    description:
      "Bootcamp AWS em Cibersegurança e estudos para Especialista em IA: evoluir é parte do trabalho.",
  },
  {
    title: "Comunicação & Liderança",
    accent: "brand",
    description:
      "Leitura e estudo constante sobre comunicação, equipes e liderança, com cursos de Liderança, Storytelling e Negociação.",
  },
];

export const stackCategories: { id: StackCategory | "all"; label: string }[] = [
  { id: "all", label: "Tudo" },
  { id: "fullstack", label: "Fullstack" },
  { id: "devops", label: "DevOps & Cloud" },
  { id: "dados", label: "Dados & Mensageria" },
  { id: "praticas", label: "Práticas" },
];

export const stack: StackItem[] = [
  { name: ".NET (C#)", category: "fullstack", accent: "brand", note: "Backend principal" },
  { name: "Vue.js", category: "fullstack", accent: "brand", note: "Frontend principal" },
  { name: "React", category: "fullstack", accent: "brand", note: "Projetos freelance" },
  { name: "Node.js", category: "fullstack", accent: "brand", note: "APIs & serviços" },
  { name: "Python", category: "fullstack", accent: "brand", note: "Automações" },
  { name: "AWS", category: "devops", accent: "tech", note: "Infraestrutura" },
  { name: "Docker", category: "devops", accent: "tech", note: "Containers" },
  { name: "CI/CD", category: "devops", accent: "tech", note: "Pipelines automatizados" },
  { name: "GitOps", category: "devops", accent: "tech", note: "Versionamento & deploy" },
  { name: "Ambientes", category: "devops", accent: "tech", note: "Gestão de ambientes" },
  { name: "Grafana", category: "devops", accent: "tech", note: "Observabilidade" },
  { name: "PostgreSQL", category: "dados", accent: "tech", note: "Relacional" },
  { name: "MongoDB", category: "dados", accent: "tech", note: "Documentos" },
  { name: "RabbitMQ", category: "dados", accent: "tech", note: "Mensageria" },
  { name: "Clean Code", category: "praticas", accent: "brand", note: "Legibilidade" },
  { name: "SOLID", category: "praticas", accent: "brand", note: "Design OO" },
  { name: "Integração Contínua", category: "praticas", accent: "brand", note: "Qualidade a cada push" },
  { name: "Testes", category: "praticas", accent: "brand", note: "Unitários & automatizados" },
  { name: "Rituais de Sprint", category: "praticas", accent: "brand", note: "Agilidade" },
];

/** Etapas do diagrama de pipeline (Stack & Arquitetura). */
export const pipeline = [
  { label: "Código", sub: ".NET · Vue" },
  { label: "Git", sub: "GitOps" },
  { label: "CI/CD", sub: "Testes" },
  { label: "Docker", sub: "Build" },
  { label: "AWS", sub: "Deploy" },
  { label: "Grafana", sub: "Observa" },
] as const;

export const experiences: Experience[] = [
  {
    id: "fullstack-devops",
    role: "Desenvolvedor Fullstack e DevOps",
    period: "Jun/2025 – Atual",
    current: true,
    kind: "Empresa",
    summary:
      "Atuação dupla: desenvolvimento fullstack como frente principal e responsabilidade pela esteira DevOps do time.",
    highlight: "Participação no AWS Summit São Paulo",
    facets: [
      {
        id: "fullstack",
        label: "Fullstack",
        bullets: [
          "Desenvolvimento fullstack principal com .NET (C#) no backend e Vue.js no frontend.",
          "Modelagem e persistência com PostgreSQL e MongoDB.",
          "Mensageria assíncrona entre serviços com RabbitMQ.",
        ],
        tags: [".NET (C#)", "Vue.js", "PostgreSQL", "MongoDB", "RabbitMQ"],
      },
      {
        id: "devops",
        label: "DevOps",
        bullets: [
          "Responsável por versionamento e fluxo GitOps.",
          "Condução dos rituais de Sprint.",
          "Automação com pipelines CI/CD e containers Docker.",
          "Gerenciamento de ambientes e infraestrutura AWS.",
          "Observabilidade com Grafana.",
        ],
        tags: ["GitOps", "CI/CD", "Docker", "AWS", "Grafana", "Sprint"],
      },
    ],
  },
  {
    id: "fullstack",
    role: "Desenvolvedor Fullstack",
    period: "Fev/2024 – Jun/2025",
    kind: "Empresa",
    summary:
      "Desenvolvimento de aplicações web e serviços com foco em código limpo, testes e integração contínua.",
    facets: [
      {
        id: "main",
        label: "Atuação",
        bullets: [
          "Desenvolvimento de aplicações web e serviços.",
          "Código limpo como padrão de entrega.",
          "Testes e integração contínua no dia a dia.",
        ],
        tags: ["Clean Code", "Testes", "Integração Contínua"],
      },
    ],
  },
  {
    id: "freelancer",
    role: "Freelancer",
    period: "Há alguns anos – Atual",
    current: true,
    kind: "Freelance",
    summary:
      "Soluções reais para clientes em múltiplas arquiteturas, com sistemas completos em produção e projetos ativos até hoje.",
    facets: [
      {
        id: "main",
        label: "Atuação",
        bullets: [
          "Sistemas completos em produção com Node.js, React, Python, .NET e Vue.js.",
          "Bancos PostgreSQL e MongoDB.",
          "Infraestrutura na AWS.",
          "Automações de processos em Python.",
        ],
        tags: ["Node.js", "React", "Python", ".NET", "Vue.js", "PostgreSQL", "MongoDB", "AWS"],
      },
    ],
  },
];

export const education: EducationItem[] = [
  {
    title: "Bacharelado em Sistemas de Informação",
    period: "2021 – 2024",
    status: "Concluído",
    accent: "tech",
    description: "Base sólida em engenharia de software, dados, redes e gestão de sistemas.",
  },
  {
    title: "Bootcamp AWS — Cibersegurança",
    org: "AWS",
    period: "Em andamento",
    status: "Em andamento",
    accent: "tech",
    description: "Segurança em nuvem aplicada à infraestrutura e às esteiras que já opero no dia a dia.",
  },
  {
    title: "Especialista em IA",
    period: "Foco atual",
    status: "Em estudo",
    accent: "brand",
    description: "Estudos direcionados para aplicar Inteligência Artificial em produtos e automações.",
  },
];

export const softSkillCourses = ["Liderança", "Storytelling", "Negociação"] as const;

export const practices = [
  "Clean Code",
  "SOLID",
  "Integração Contínua",
  "Testes unitários",
  "Testes automatizados",
] as const;

export const navLinks = [
  { href: "/#sobre", label: "Sobre", id: "sobre" },
  { href: "/#stack", label: "Stack", id: "stack" },
  { href: "/#experiencia", label: "Experiência", id: "experiencia" },
  { href: "/#formacao", label: "Formação", id: "formacao" },
  { href: "/#contato", label: "Contato", id: "contato" },
] as const;
