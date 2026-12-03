export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://legrand-arquitetura.vercel.app";

const WHATSAPP_NUMBER = "5547997454497";

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const BRAND = {
  name: "Legrand Arquitetura",
  shortName: "Legrand",
  tagline: "Arquitetura Contemporânea, Interiores e Gestão de Obras",
  bio: "Atendemos aos desejos de cada cliente aliados às necessidades técnicas de cada projeto, entregando soluções exclusivas com atenção rigorosa aos detalhes.",
  whatsappNumber: WHATSAPP_NUMBER,
  whatsappDisplay: "+55 (47) 99745-4497",
  whatsappShort: "(47) 99745-4497",
  whatsappBaseUrl:
    "https://wa.me/5547997454497?text=Ol%C3%A1%21+Vi+o+portf%C3%B3lio+da+Legrand+Arquitetura+e+gostaria+de+conversar+sobre+um+projeto.",
  altPhoneDisplay: "(47) 99982-9142",
  altPhoneHref: "tel:+5547999829142",
  email: "contato@legrandarquitetura.com.br",
  address: "Al. Rolf Colin, 109 – Bairro América, Joinville – SC, CEP 89204-070",
  shortAddress: "Al. Rolf Colin, 109 • América, Joinville - SC",
  secondaryAddress:
    "R. Dona Francisca, 1963, Sala 102 – Saguaçú, Joinville – SC",
  mapsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=Al.+Rolf+Colin,+109+-+Am%C3%A9rica,+Joinville+-+SC,+89204-070",
  hoursShort: "Seg a Sex: 08h00 às 18h00",
  accessibility: "Entrada e estacionamento acessíveis para cadeirantes",
  rating: {
    score: "4.7",
    numeric: 4.7,
    count: 31,
  },
  socials: {
    instagramHandle: "@legrandarquitetura",
    instagramUrl: "https://www.instagram.com/legrandarquitetura/",
    facebookUrl: "https://www.facebook.com/legrandarquitetura/",
    homifyUrl:
      "https://www.homify.com.br/profissionais/565959/legrand-arquitetura",
    homifyLabel: "homify (32 projetos)",
    archtrendsUrl: "https://archtrends.com/profile/legrand-1",
  },
} as const;

export interface ServiceItem {
  id: string;
  index: string;
  category: "Residencial" | "Comercial" | "Interiores" | "Reformas" | "Gestão";
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  whatsappMessage: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: "arquitetura-residencial",
    index: "01",
    category: "Residencial",
    title: "Arquitetura Residencial",
    subtitle: "Casas térreas, sobrados, aclives e condomínios fechados",
    description:
      "Projetos autorais pensados para a topografia real do lote — incluindo terrenos em aclive e residências em condomínios como Alphaville — equilibrando privacidade, insolação e integração com a natureza.",
    highlights: [
      "Implantação estratégica em aclives",
      "Ventilação cruzada e luz natural",
      "Concreto, madeira e planos de vidro",
    ],
    image: "/images/servico-residencial.jpg",
    imageAlt:
      "Residência contemporânea em condomínio fechado com planos horizontais, concreto aparente, brises de madeira e jardim integrado",
    whatsappMessage:
      "Olá! Vi o portfólio da Legrand Arquitetura e gostaria de conversar sobre um projeto de Arquitetura Residencial.",
  },
  {
    id: "arquitetura-comercial",
    index: "02",
    category: "Comercial",
    title: "Arquitetura Comercial",
    subtitle: "Escritórios, empresas e espaços de atendimento",
    description:
      "Espaços corporativos, lojas e agências — como projetos desenvolvidos para cooperativas Sicredi — onde fluxo operacional, acústica e identidade arquitetônica trabalham a favor da experiência do cliente.",
    highlights: [
      "Layout funcional e fluxo otimizado",
      "Conforto acústico e lumínico",
      "Identidade espacial contemporânea",
    ],
    image: "/images/servico-comercial.jpg",
    imageAlt:
      "Interior corporativo contemporâneo com pilares de concreto aparente, forro ripado em madeira e salas de reunião envidraçadas",
    whatsappMessage:
      "Olá! Vi o portfólio da Legrand Arquitetura e gostaria de conversar sobre um projeto de Arquitetura Comercial.",
  },
  {
    id: "arquitetura-interiores",
    index: "03",
    category: "Interiores",
    title: "Arquitetura de Interiores",
    subtitle: "Livings integrados, áreas gourmet, cozinhas e lazer",
    description:
      "Planejamento completo de interiores residenciais: livings integrados, cozinhas, banheiros, áreas gourmet em cimento queimado e áreas de lazer com piscina, deck e pergolado metálico.",
    highlights: [
      "Detalhamento completo de marcenaria",
      "Luminotécnica e paginação de pisos",
      "Integração fluida entre interno e externo",
    ],
    image: "/images/servico-interiores.jpg",
    imageAlt:
      "Living e sala de jantar contemporâneos integrados ao jardim com forro em madeira natural e grandes esquadrias de vidro",
    whatsappMessage:
      "Olá! Vi o portfólio da Legrand Arquitetura e gostaria de conversar sobre um projeto de Arquitetura de Interiores.",
  },
  {
    id: "reformas-ampliacoes",
    index: "04",
    category: "Reformas",
    title: "Reformas e Ampliações",
    subtitle: "Fachadas residenciais e transformações Antes × Depois",
    description:
      "Remodelação estrutural, modernização de fachadas — preservando ou atualizando coberturas existentes — e renovação completa de cozinhas, banheiros e casas familiares com foco em viabilidade técnica.",
    highlights: [
      "Retrofit de fachadas sem perda estrutural",
      "Separação de acessos e novos volumes",
      "Transformações completas Antes × Depois",
    ],
    image: "/images/servico-reformas.jpg",
    imageAlt:
      "Cozinha contemporânea reformada com marcenaria em madeira natural, bancada em pedra clara e iluminação linear embutida",
    whatsappMessage:
      "Olá! Vi o portfólio da Legrand Arquitetura e gostaria de conversar sobre um projeto de Reformas e Ampliações.",
  },
  {
    id: "consultoria-gestao",
    index: "05",
    category: "Gestão",
    title: "Consultoria e Gestão de Obras",
    subtitle: "Regularizações e acompanhamento técnico presencial ou online",
    description:
      "Consultoria técnica desde a escolha do terreno, regularizações de imóveis e acompanhamento próximo de obra — garantindo fidelidade ao projeto executivo com atendimento presencial em Joinville e online.",
    highlights: [
      "Compatibilização técnica e orçamentária",
      "Regularização e aprovação legal",
      "Atendimento presencial e online",
    ],
    image: "/images/servico-gestao.jpg",
    imageAlt:
      "Mesa de concreto de escritório de arquitetura com pranchas técnicas, escalímetro e amostras de madeira, concreto, aço e vidro",
    whatsappMessage:
      "Olá! Vi o portfólio da Legrand Arquitetura e gostaria de conversar sobre Consultoria e Gestão de Obras.",
  },
];

export interface ProjectItem {
  id: string;
  code: string;
  title: string;
  typology: string;
  location: string;
  description: string;
  materials: string[];
  image: string;
  imageAlt: string;
  featured?: boolean;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "casa-ea",
    code: "PRJ—01",
    title: "Casa E|A",
    typology: "Residencial • Terreno em Aclive",
    location: "Joinville — SC",
    description:
      "Implantada em terreno em aclive para tirar partido da topografia: a garagem ocupa o pavimento térreo, enquanto a área social, a piscina e o espaço gourmet elevam-se no pavimento superior para valorizar a vista, combinando concreto aparente e madeira natural.",
    materials: ["Concreto Aparente", "Madeira Natural", "Vidro"],
    image: "/images/projeto-casa-ea.jpg",
    imageAlt:
      "Casa E|A em terreno em aclive com garagem no térreo, pavimento superior em concreto aparente e madeira com piscina elevada",
    featured: true,
  },
  {
    id: "telhado-inclinado",
    code: "PRJ—02",
    title: "Residência Contemporânea — Telhado Inclinado",
    typology: "Residencial • Dois Pavimentos",
    location: "Joinville — SC",
    description:
      "Sobrado contemporâneo com garagem integrada e cobertura inclinada estrategicamente afastada da laje estrutural, criando aberturas contínuas para entrada de luz natural e ventilação cruzada constante.",
    materials: ["Laje em Balanço", "Iluminação Zenital", "Ventilação Cruzada"],
    image: "/images/projeto-telhado-inclinado.jpg",
    imageAlt:
      "Residência de dois pavimentos com garagem integrada e telhado inclinado afastado da laje para aberturas de luz natural",
  },
  {
    id: "area-de-lazer",
    code: "PRJ—03",
    title: "Área de Lazer Residencial",
    typology: "Lazer & Paisagismo Integrado",
    location: "Joinville — SC",
    description:
      "Extensão externa da casa desenhada para convivência em qualquer estação: piscina integrada ao deck em madeira natural, parede verde viva e pergolado em estrutura metálica e vidro.",
    materials: ["Deck de Madeira", "Estrutura Metálica", "Parede Verde"],
    image: "/images/projeto-area-lazer.jpg",
    imageAlt:
      "Área de lazer residencial com piscina, deck de madeira natural, jardim vertical e pergolado em aço escuro e vidro",
  },
  {
    id: "gourmet-cg",
    code: "PRJ—04",
    title: "Área Gourmet Apartamento C|G",
    typology: "Arquitetura de Interiores",
    location: "Joinville — SC",
    description:
      "Espaço íntimo e altamente funcional que contrapõe a textura mineral da bancada monolítica em cimento queimado ao calor dos painéis amadeirados ripados e à iluminação indireta.",
    materials: ["Cimento Queimado", "Painéis Amadeirados", "Iluminação Cênica"],
    image: "/images/projeto-gourmet-cg.jpg",
    imageAlt:
      "Área gourmet Apartamento C|G com bancada em cimento queimado, painéis ripados de madeira e iluminação linear acolhedora",
  },
  {
    id: "reforma-fachada",
    code: "PRJ—05",
    title: "Reforma de Fachada Residencial",
    typology: "Reforma & Retrofit Arquitetônico",
    location: "Joinville — SC",
    description:
      "Renovação estética inteligente mantendo o telhado original: um novo elemento arquitetônico unifica as janelas frontais enquanto reorganiza os fluxos com separação clara para pedestres e veículos.",
    materials: ["Preservação Estrutural", "Elemento Unificador", "Novos Acessos"],
    image: "/images/projeto-fachada-reforma.jpg",
    imageAlt:
      "Fachada residencial renovada preservando o telhado original com volume horizontal contemporâneo e acessos separados",
  },
];

export interface MaterialItem {
  index: string;
  title: string;
  description: string;
}

export const MATERIAL_DNA: MaterialItem[] = [
  {
    index: "01",
    title: "Concreto Aparente & Cimento Queimado",
    description:
      "Honestidade estrutural, rigor geométrico e superfícies monolíticas de alta durabilidade e leitura atemporal.",
  },
  {
    index: "02",
    title: "Madeira Natural & Painéis Amadeirados",
    description:
      "Acolhimento tátil e conforto acústico que equilibram a precisão mineral do concreto e do aço.",
  },
  {
    index: "03",
    title: "Grandes Planos de Vidro & Aço",
    description:
      "Vãos generosos em esquadrias e pergolados metálicos que dissolvem a fronteira entre interiores e paisagem.",
  },
  {
    index: "04",
    title: "Luz Natural & Ventilação Estratégica",
    description:
      "Afastamentos de cobertura, orientação solar e aberturas calculadas para o clima de Joinville.",
  },
];

export interface ProcessStep {
  index: string;
  title: string;
  summary: string;
  deliverables: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    index: "01",
    title: "Briefing & Estudo do Terreno",
    summary:
      "Escuta aprofundada da rotina, necessidades práticas e orçamento, somada à análise de topografia, insolação, ventilação e legislação municipal.",
    deliverables: "Diagnóstico de viabilidade • Programa de necessidades",
  },
  {
    index: "02",
    title: "Estudo Preliminar & Volumetria 3D",
    summary:
      "Desenvolvimento do partido arquitetônico com plantas humanizadas, implantação em aclive ou plano, definição material e imagens em 3D para validação clara.",
    deliverables: "Plantas baixas • Volumetria 3D • Paleta de materiais",
  },
  {
    index: "03",
    title: "Projeto Executivo & Detalhamento Técnico",
    summary:
      "Pranchas executivas completas com cotas precisas, pontos elétricos e hidráulicos, luminotécnica, paginações e detalhamento de marcenaria para obra sem improviso.",
    deliverables: "Caderno executivo • Detalhamento de marcenaria e áreas molhadas",
  },
  {
    index: "04",
    title: "Compatibilização & Acompanhamento de Obra",
    summary:
      "Alinhamento técnico entre arquitetura, engenharia e fornecedores, com visitas programadas ou gestão online para que a execução reflita fielmente o projeto.",
    deliverables: "Compatibilização de disciplinas • Visitas técnicas e suporte",
  },
];

export interface ReviewHighlight {
  id: string;
  tag: string;
  quote: string;
  author: string;
  context: string;
}

export const REVIEWS: ReviewHighlight[] = [
  {
    id: "versatilidade",
    tag: "Portfólio Versátil",
    quote:
      "Um escritório com portfólio versátil, que consegue atender com a mesma precisão quem busca soluções práticas e funcionais ou projetos residenciais totalmente personalizados.",
    author: "Avaliação verificada no Google",
    context: "Cliente Residencial • Joinville - SC",
  },
  {
    id: "atendimento",
    tag: "Atendimento Prestativo",
    quote:
      "Atendimento prestativo do primeiro contato ao desenvolvimento técnico. Escutaram nossas demandas de rotina e traduziram tudo em uma planta clara, iluminada e muito bem resolvida.",
    author: "Avaliação verificada no Google",
    context: "Projeto de Interiores & Reforma",
  },
  {
    id: "custo-beneficio",
    tag: "Valor & Competitividade",
    quote:
      "Proposta honesta e preço competitivo frente ao nível de detalhamento arquitetônico entregue. Soluções inteligentes para aproveitar o terreno sem desperdiçar orçamento na obra.",
    author: "Avaliação verificada no Google",
    context: "Consultoria & Projeto Arquitetônico",
  },
];
