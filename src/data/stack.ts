export const categories = ['Linguagens', 'Back-end', 'Front-end', 'Banco de dados', 'Inteligência artificial', 'Ferramentas e DevOps'] as const
export const statusOptions = ['Utilizada em projetos', 'Em aprendizado', 'Utilizada em produção'] as const

type Technology = {
  name: string; category: typeof categories[number]; status: typeof statusOptions[number]; usage: string; icon?: string
}
const [languages, backend, frontend, database, ai, devops] = categories
const [projects, learning] = statusOptions

export const technologies: Technology[] = [
  { name: 'Python', category: languages, status: projects, usage: 'Back-end do Reali e do Finly.', icon: 'python' },
  { name: 'JavaScript', category: languages, status: projects, usage: 'Interface e integração com a API do Finly.', icon: 'javascript' },
  { name: 'SQL', category: languages, status: projects, usage: 'Consultas e modelagem de dados no Finly.' },
  { name: 'Django', category: backend, status: projects, usage: 'Back-end do Reali e do Finly.', icon: 'django' },
  { name: 'Django REST Framework', category: backend, status: projects, usage: 'APIs do Reali e do Finly.', icon: 'drf' },
  { name: 'Flask', category: backend, status: learning, usage: 'Estudo de aplicações e serviços web em Python.', icon: 'flask' },
  { name: 'APIs REST', category: backend, status: projects, usage: 'Comunicação com as interfaces do Reali e do Finly.' },
  { name: 'React', category: frontend, status: projects, usage: 'Interface web do Finly.', icon: 'react' },
  { name: 'React Native', category: frontend, status: projects, usage: 'Aplicação móvel do Reali.', icon: 'react' },
  { name: 'HTML5', category: frontend, status: projects, usage: 'Estrutura da interface web.', icon: 'html5' },
  { name: 'CSS3', category: frontend, status: projects, usage: 'Estilização e adaptação da interface web.', icon: 'css3' },
  { name: 'PostgreSQL', category: database, status: projects, usage: 'Persistência dos dados do Reali.', icon: 'postgresql' },
  { name: 'MySQL', category: database, status: learning, usage: 'Estudo de bancos relacionais e consultas.', icon: 'mysql' },
  { name: 'SQLite', category: database, status: learning, usage: 'Estudo de persistência e bancos locais.', icon: 'sqlite' },
  { name: 'YOLO', category: ai, status: projects, usage: 'Detecção de alunos e pratos no Reali.', icon: 'ultralytics' },
  { name: 'ByteTrack', category: ai, status: projects, usage: 'Rastreamento de objetos entre quadros no Reali.' },
  { name: 'OpenCV', category: ai, status: projects, usage: 'Processamento de imagens e vídeo no Reali.', icon: 'opencv' },
  { name: 'Visão computacional', category: ai, status: projects, usage: 'Fluxo de contagem automatizada do Reali.' },
  { name: 'APIs de LLMs', category: ai, status: learning, usage: 'Estudo de integração com assistentes e modelos de linguagem.' },
  { name: 'Git', category: devops, status: projects, usage: 'Versionamento dos projetos.', icon: 'git' },
  { name: 'GitHub', category: devops, status: projects, usage: 'Repositórios do Reali e do Finly.', icon: 'github' },
  { name: 'Docker', category: devops, status: learning, usage: 'Estudo de ambientes reproduzíveis e contêineres.', icon: 'docker' },
]

export const engineering = [
  { title: 'APIs REST e integração', project: 'Finly', slug: 'finly', text: 'A API conecta lançamentos, categorias e filtros à interface em React.' },
  { title: 'Modelagem de dados', project: 'Finly', slug: 'finly', text: 'Relacionar movimentações e categorias permite filtrar o histórico e compor indicadores.' },
  { title: 'Autenticação, autorização e permissões', project: 'Reali', slug: 'reali', text: 'A gestão de acessos faz parte da arquitetura multi-tenant e da separação dos dados por instituição.' },
  { title: 'Visão computacional', project: 'Reali', slug: 'reali', text: 'Detecção e rastreamento em vídeo apoiam a contagem de alunos e pratos.' },
  { title: 'Arquitetura e desenvolvimento Full Stack', project: 'Legado ProProfissão', slug: 'legado-proprofissao', text: 'O estudo de arquitetura prevê um catálogo web, uma API e um banco relacional organizado por edição.' },
  { title: 'Testes automatizados e versionamento', project: 'Finly', slug: 'finly', text: 'O fluxo de receitas e despesas é um cenário para praticar testes de regras de negócio. O código é versionado com Git e GitHub.' },
]
