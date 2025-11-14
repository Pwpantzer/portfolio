export type Project = {
  title: string;
  description: string;
  tech: string[];
  link?: string;
  repo?: string;
};

export const projects: Project[] = [
  {
    title: 'Class Registration Chrome Extension',
    description:
      'Automated course registration with DOM scraping and event orchestration; helped students secure seats during peak demand.',
    tech: ['JavaScript', 'Chrome Extensions', 'HTML', 'CSS'],
    link: '',
    repo: 'https://github.com/Pwpantzer/cnu-auto-registration',
  },
  {
    title: 'AST-Based Code Hallucination Detector',
    description:
      'Research pipeline that detects knowledge-conflicting hallucinations in LLM-generated code via deterministic AST analysis.',
    tech: ['Python', 'AST', 'LLM Evaluation'],
    link: '',
    repo: '',
  },
  {
    title: '3D Ray Tracer',
    description:
      'Intermediate ray tracer ported from C to C++; implements Vec/Color/Object abstractions, dynamic binding, and operator overloading.',
    tech: ['C++'],
    link: '',
    repo: '',
  },
];
