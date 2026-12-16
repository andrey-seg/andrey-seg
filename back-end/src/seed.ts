import { ProjectCategory } from "./enums/ProjectCategory";
import { IProfileDto } from "./interfaces/IProfileDto";
import { IProfileRepository } from "./interfaces/IProfileRepository";
import { Profile } from "./models/Profile";

const PROFILE_CONTENT: IProfileDto = {
    firstName: "Andrey",
    lastName: "Segobia",
    headline: "Desenvolvedor Full Stack | Back-end | Node.js",
    location: "Nova Andradina, MS",
    about: "Desenvolvedor Full Stack com foco em back-end e APIs REST. Experiência acadêmica (IFMS) no desenvolvimento de APIs com Node.js, NestJS e Express, com persistência em bancos relacionais PostgreSQL e MySQL. Desenvolve e publica aplicações web em produção para os setores de agronegócio e saúde, com React, TypeScript, Vite e testes unitários automatizados em Jest. Aplica POO, princípios SOLID, Clean Code e Design Patterns. Possui experiência em suporte técnico e infraestrutura de redes. Graduando em Análise e Desenvolvimento de Sistemas pelo IFMS.",
    nextGoals: "Em busca de aprofundamento em React, bancos NoSQL e DevOps.",
    contact: {
        email: "andrey.segobia.pro@gmail.com",
        phone: "(67) 99611-7082",
        location: "Nova Andradina, MS, Brasil",
        linkedinUrl: "https://linkedin.com/in/andrey-segobia-6702a0359",
        githubUrl: "https://github.com/andrey-seg",
    },
    experiences: [
        {
            id: "freelance-full-stack",
            role: "Desenvolvedor Full Stack (autônomo)",
            company: null,
            location: "Nova Andradina, MS",
            startMonth: "2026-06",
            endMonth: null,
            highlights: [
                "Desenvolvimento e publicação de aplicações web em produção com React, TypeScript e Vite (AgroCal e Calculadora de Amoxicilina).",
                "Atuação no ciclo completo: levantamento de requisitos, desenvolvimento, testes, deploy e manutenção.",
                "Testes unitários automatizados com Jest; versionamento com Git e GitHub e publicação de projetos open source.",
            ],
        },
        {
            id: "logos-servicos",
            role: "Atendente de Atendimento ao Cliente",
            company: "Logos Serviços (terceirizada da Energisa)",
            location: null,
            startMonth: "2026-02",
            endMonth: "2026-06",
            highlights: [
                "Análise, aprovação e encaminhamento de solicitações de ligação à rede elétrica em sistemas corporativos.",
            ],
        },
        {
            id: "eletrocal",
            role: "Jovem Aprendiz",
            company: "Eletrocal Indústria e Comércio de Materiais Elétricos",
            location: null,
            startMonth: "2025-08",
            endMonth: "2026-03",
            highlights: [
                "Programa Jovem Aprendiz em indústria de fios e componentes elétricos.",
            ],
        },
        {
            id: "jbs",
            role: "Assistente de TI (Suporte Técnico e Infraestrutura)",
            company: "JBS",
            location: null,
            startMonth: "2025-03",
            endMonth: "2025-09",
            highlights: [
                "Suporte técnico e help desk aos usuários do ambiente corporativo, com resolução de problemas de conectividade de rede (troubleshooting).",
                "Reorganização da infraestrutura de rede interna, facilitando a manutenção do ambiente.",
                "Cabeamento de rede e instalação de novos pontos de acesso interligados ao servidor local.",
            ],
        },
    ],
    education: [
        {
            id: "ads",
            course: "Tecnologia em Análise e Desenvolvimento de Sistemas",
            institution: "IFMS",
            startMonth: "2025-03",
            endMonth: "2027-12",
            inProgress: true,
        },
        {
            id: "agropecuaria",
            course: "Técnico em Agropecuária (Ensino Médio Integrado)",
            institution: "IFMS",
            startMonth: "2022-03",
            endMonth: "2025-12",
            inProgress: false,
        },
    ],
    certifications: [
        { id: "aws-cloud-foundations", title: "AWS Academy Graduate – Cloud Foundations", issuer: "Amazon Web Services" },
        { id: "startup-day", title: "Startup Day", issuer: "Sebrae" },
    ],
    awards: [
        {
            id: "campus-mobile",
            title: "Finalista da 14ª edição do Campus Mobile, com startup de tecnologia para o agronegócio",
            issuer: "Instituto Claro",
        },
        { id: "samsung-ocean", title: "Finalista", issuer: "Samsung Ocean" },
    ],
    languages: [
        { id: "portuguese", name: "Português", level: "Nativo" },
        { id: "english", name: "Inglês", level: "Fluente (C2)" },
        { id: "spanish", name: "Espanhol", level: "Básico" },
        { id: "italian", name: "Italiano", level: "Básico" },
    ],
    projects: [
        {
            id: "agrocal",
            category: ProjectCategory.PERSONAL,
            title: "AgroCal – Calculadora Agrícola de Campo",
            stack: ["TypeScript", "React", "Vite", "Jest", "Git", "Render"],
            highlights: [
                "Aplicação web responsiva com 50 funções agronômicas para uso no campo, com processamento no próprio dispositivo.",
                "Testes unitários automatizados em Jest; versionamento com Git e GitHub e deploy no Render.",
            ],
            liveUrl: "https://agrocal.onrender.com",
            repositoryUrl: null,
        },
        {
            id: "amoxicillin-calculator",
            category: ProjectCategory.PERSONAL,
            title: "Calculadora de Amoxicilina (open source)",
            stack: ["TypeScript", "Vite", "Jest"],
            highlights: [
                "Cálculo de dose por peso corporal (mg/kg/dia), com divisão em 2, 3 ou 4 tomadas diárias.",
                "Testes unitários automatizados com Jest para validar os cálculos de dose.",
            ],
            liveUrl: "https://calculadoradeamoxilina.onrender.com",
            repositoryUrl: null,
        },
        {
            id: "agroroute",
            category: ProjectCategory.PERSONAL,
            title: "AgroRoute – Otimizador de Rotas Agrícolas",
            stack: ["Python", "Streamlit", "Pandas", "API OpenRouteService"],
            highlights: [
                "Aplicação web que gera rotas otimizadas para o transporte de commodities agrícolas, integrada a uma API externa de rotas.",
                "Redução de até 25% no custo total de transporte com o uso de rotas alternativas.",
            ],
            liveUrl: null,
            repositoryUrl: "https://github.com/andrey-seg/Projeto-agroRoute-strem",
        },
        {
            id: "agro-scripts",
            category: ProjectCategory.PERSONAL,
            title: "Automação de Cálculos Agrários",
            stack: ["Java", "POO", "SOLID"],
            highlights: [
                "Scripts que automatizam cálculos financeiros e operacionais do agronegócio, entregando o resultado em poucos segundos.",
            ],
            liveUrl: null,
            repositoryUrl: "https://github.com/andrey-seg/Script-agro",
        },
        {
            id: "movies-api",
            category: ProjectCategory.ACADEMIC,
            title: "API REST de Cadastro de Filmes",
            stack: ["NestJS", "TypeScript"],
            highlights: [
                "API REST para cadastro e gerenciamento de filmes, estruturada em módulos, controllers e services do NestJS.",
            ],
            liveUrl: null,
            repositoryUrl: null,
        },
        {
            id: "express-apis",
            category: ProjectCategory.ACADEMIC,
            title: "APIs REST com Node.js e Express",
            stack: ["Node.js", "Express.js", "PostgreSQL", "MySQL", "SQL"],
            highlights: [
                "Desenvolvimento de APIs REST com persistência em bancos relacionais PostgreSQL e MySQL.",
                "Modelagem de banco de dados relacional e escrita de consultas SQL.",
            ],
            liveUrl: null,
            repositoryUrl: null,
        },
        {
            id: "event-tickets",
            category: ProjectCategory.ACADEMIC,
            title: "Gerenciamento de Tickets de Eventos",
            stack: ["TypeScript", "Design Patterns"],
            highlights: [
                "Sistema de gerenciamento de tickets de eventos aplicando Design Patterns e princípios de POO.",
            ],
            liveUrl: null,
            repositoryUrl: null,
        },
    ],
    skillGroups: [
        { id: "languages", name: "Linguagens", skills: ["JavaScript", "TypeScript", "Python", "Java", "SQL"] },
        {
            id: "back-end",
            name: "Back-end",
            skills: ["Node.js", "NestJS", "Express.js", "APIs REST", "integração de APIs", "web scraping (Puppeteer)"],
        },
        {
            id: "front-end",
            name: "Front-end",
            skills: ["React", "Vite", "HTML5", "CSS3", "Tailwind CSS", "design responsivo"],
        },
        { id: "database", name: "Banco de dados", skills: ["PostgreSQL", "MySQL", "modelagem relacional"] },
        {
            id: "testing-and-practices",
            name: "Testes e boas práticas",
            skills: ["Jest (testes unitários)", "POO", "SOLID", "Clean Code", "Design Patterns"],
        },
        {
            id: "cloud-and-tools",
            name: "Cloud e ferramentas",
            skills: ["AWS", "Git", "GitHub", "Linux", "deploy de aplicações web (Render)"],
        },
        {
            id: "data-and-automation",
            name: "Dados e automação",
            skills: ["Python", "Pandas", "Streamlit", "automação de processos"],
        },
        {
            id: "infrastructure",
            name: "Infraestrutura",
            skills: ["Suporte técnico", "help desk", "redes TCP/IP", "troubleshooting", "Windows", "Linux"],
        },
    ],
    technologies: [
        { id: "html5", name: "HTML5", description: "Linguagem de marcação que estrutura o conteúdo de uma página: títulos, textos, links, imagens e formulários." },
        { id: "css3", name: "CSS3", description: "Define o visual da página: cores, tipografia, layout, responsividade e animações." },
        { id: "javascript", name: "JavaScript", description: "Linguagem que dá interatividade às páginas e também roda em servidores." },
        { id: "typescript", name: "TypeScript", description: "JavaScript com tipos: ajuda a achar erros antes de rodar o código e deixa projetos grandes mais seguros." },
        { id: "nodejs", name: "Node.js", description: "Ambiente que executa JavaScript fora do navegador, usado para criar back-ends, APIs e ferramentas." },
        { id: "python", name: "Python", description: "Linguagem de leitura simples, boa para automação, análise de dados e algoritmos, como o otimizador de rotas." },
        { id: "java", name: "Java", description: "Linguagem orientada a objetos, robusta e muito usada em sistemas corporativos. Aqui, nos scripts de cálculo agropecuário." },
        { id: "sql", name: "SQL", description: "Linguagem para consultar, inserir e organizar dados em bancos relacionais." },
        { id: "git", name: "Git", description: "Controle de versão: registra o histórico do código e permite trabalhar em ramificações sem perder nada." },
        { id: "github", name: "GitHub", description: "Plataforma que hospeda repositórios Git e facilita colaboração, revisão de código e publicação de projetos." },
        { id: "vscode", name: "VS Code", description: "Editor de código leve e extensível, com depuração e Git integrados." },
        { id: "rest-apis", name: "REST APIs", description: "Padrão para sistemas conversarem pela web usando requisições HTTP e dados em JSON." },
        { id: "oop", name: "POO", description: "Programação orientada a objetos: organiza o código em classes e objetos para reaproveitar e manter com facilidade." },
        { id: "logic", name: "Lógica", description: "Base de toda programação: decompor um problema em passos claros e resolvê-lo com algoritmos." },
    ],
    softSkills: [
        { id: "teamwork", title: "Trabalho em equipe", summary: "Colaboro bem com pessoas de diferentes áreas.", details: null },
        { id: "communication", title: "Comunicação clara", summary: "Explico ideias técnicas de forma simples e direta.", details: null },
        { id: "organization", title: "Organização", summary: "Mantenho prazos, documentos e processos em ordem.", details: null },
        { id: "proactivity", title: "Proatividade", summary: "Antecipo problemas e busco soluções sem esperar.", details: null },
        { id: "continuous-learning", title: "Aprendizado contínuo", summary: "Estudo novas tecnologias o tempo todo.", details: null },
        { id: "problem-solving", title: "Resolução de problemas", summary: "Analiso o cenário e encontro caminhos práticos.", details: null },
    ],
};

export async function ensureProfile(profileRepository: IProfileRepository): Promise<void> {
    const existing = await profileRepository.get();
    if (existing) {
        return;
    }
    await profileRepository.save(new Profile(PROFILE_CONTENT));
}
