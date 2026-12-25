export type TechLevel = "Aprendendo" | "Intermediário" | "Confortável";

export interface Technology {
  name: string;
  category: "Backend" | "Banco de Dados" | "Mensageria" | "DevOps" | "Arquitetura" | "Ferramentas";
  level: TechLevel;
  since?: string;
  description: string;
}

export interface Project {
  slug: string;
  name: string;
  period: string;
  tagline: string;
  description: string;
  architecture: string;
  challenges: string[];
  stack: string[];
  /** Ausente quando o repositório é privado. */
  githubUrl?: string;
  demoUrl?: string;
}

export interface TimelineEntry {
  title: string;
  institution: string;
  period: string;
  description: string;
  kind: "formacao" | "curso" | "projeto";
}

export interface ParallelProject {
  slug: string;
  name: string;
  description: string;
  details: string;
  stack: string[];
  githubUrl: string;
  status: "Estudo" | "Em desenvolvimento";
  pending?: string;
}

export interface Achievement {
  title: string;
  issuer: string;
  year: string;
}

export interface Certificate {
  name: string;
  issuer: string;
  hours: string;
  period: string;
  /** Link público para consultar o certificado. */
  verifyUrl?: string;
}
