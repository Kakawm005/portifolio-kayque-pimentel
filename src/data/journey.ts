import type { Link } from '../types'

type Milestone = { year: string; period: string; type: string; title: string; organization?: string; text: string; attachments?: Link[] }

export const journey: Milestone[] = [
  { year: '2025', period: 'Out – Dez 2025', type: 'Experiência profissional', title: 'Estagiário · Operações', organization: 'CAIXA Econômica Federal', text: 'Utilização de sistemas corporativos e planilhas, controle de dados, acompanhamento de processos, padronização de documentos, atendimento ao cliente e suporte às atividades operacionais.' },
  { year: '2026', period: 'Fev 2026 – Dez 2029', type: 'Graduação · Cursando', title: 'Engenharia de Software', organization: 'Universidade Cidade de São Paulo · UNICID', text: 'Bacharelado em Engenharia de Software.' },
  { year: '2026', period: '2026', type: 'Formação técnica', title: 'Desenvolvimento Web Python', organization: 'Instituto PROA', text: 'Desenvolvimento de aplicações Full Stack, integração de sistemas, trabalho em equipe e projetos práticos.' },
  { year: '2026', period: '2026', type: 'Projeto acadêmico', title: 'Reali no Demoday', organization: 'Instituto PROA', text: 'Desenvolvimento de uma solução de gestão alimentar com inteligência artificial e visão computacional.' },
  { year: '2026', period: '2026', type: 'Conquista acadêmica', title: '3º lugar no quiz técnico de TI', organization: 'Instituto PROA', text: 'Quiz técnico realizado com a participação de 150 alunos.' },
]

export const certificates: { title: string; institution: string; attachments?: Link[] }[] = [
  { title: 'Programação de Banco de Dados', institution: 'SENAI' },
  { title: 'Programação em Python para Data Science', institution: 'SENAI' },
  { title: 'Introdução à AWS', institution: 'AWS Academy Learner Lab' },
]
