export const doctors = [
  {
    id: 1,
    name: "Dra. Lígia Barbosa",
    specialty: "Pediatria",
    crm: "123458",
    crmCity: "SP",
    rqe: "78911 / 78910",
    city: "São Paulo - SP".includes("São Paulo"),

    hospitals: [
      {
        name: "Hospital São Lucas",
        address: "Av. do Contorno, 3000",
      },
      {
        name: "Clínica CardioVida",
        address: "Rua Afonso Pena, 120",
      },
    ],
    healthPlans: ["Unimed", "Amil", "Particular"],
    aboutDoctor: "Pediatra com mais de 15 anos de experiência.",
    treatments: [
      "Doenças Respiratórias e Alérgicas.",
      "Doenças Virais e Exantemáticas (Infantis).",
      "Distúrbios do Crescimento e Comportamento.",
    ],
    procedures: [
      "Somatometria",
      "Retirada de corpos estranhos",
      "Otoscopia e Rinoscopia",
    ],
    contacts: [
      {
        type: "whatsapp",
        value: "(31) 98888-7766",
      },
      {
        type: "phone",
        value: "(31) 3333-4455",
      },
      {
        type: "email",
        value: "contato@medsync.com",
      },
    ],
    faq: [
      {
        question: "Atende convênio?",
        answer: "Sim, atendemos.",
      },
      {
        question: "Precisa de encaminhamento?",
        answer: "Não é necessário para consultas particulares.",
      },
      {
        question: "Faz exames no local?",
        answer: "Sim, realizamos eletrocardiograma e check-up.",
      },
    ],
    rating: "4.0",
    availabilityDate: "Seg-Sex",
    availabilityTime: "13h - 19h",
    image: require("../../assets/doctor.avif"),
  },
  {
    id: 2,
    name: "Dr. João Silva",
    specialty: "Cardiologia",
    crm: "456789",
    crmCity: "RJ",
    rqe: "45678 / 45679",
    city: "Rio de Janeiro - RJ".includes("Rio de Janeiro"),

    hospitals: [
      {
        name: "Hospital Coração Carioca",
        address: "Av. Atlântica, 1500",
      },
      {
        name: "Clínica Vida Cardio",
        address: "Rua das Laranjeiras, 220",
      },
    ],

    healthPlans: ["Unimed", "Bradesco Saúde", "Particular"],

    aboutDoctor:
      "Cardiologista com ampla experiência em prevenção e tratamento de doenças cardiovasculares.",

    treatments: [
      "Hipertensão arterial",
      "Arritmias cardíacas",
      "Insuficiência cardíaca",
    ],

    procedures: ["Eletrocardiograma", "Mapa 24h", "Teste ergométrico"],

    contacts: [
      {
        type: "whatsapp",
        value: "(21) 98888-1122",
      },
      {
        type: "phone",
        value: "(21) 3344-5566",
      },
      {
        type: "email",
        value: "cardio@medsync.com",
      },
    ],

    faq: [
      {
        question: "Atende emergência?",
        answer: "Não, apenas consultas agendadas.",
      },
      {
        question: "Realiza exames cardiológicos?",
        answer: "Sim, exames básicos são realizados no local.",
      },
      {
        question: "Aceita convênios?",
        answer: "Sim, trabalhamos com diversos convênios.",
      },
    ],

    rating: "5.0",
    availabilityDate: "Seg-Qui",
    availabilityTime: "09h - 13h",
    image: require("../../assets/doctor2.avif"),
  },

  {
    id: 3,
    name: "Dra. Ana Clara",
    specialty: "Ortopedia",
    crm: "987654",
    crmCity: "MG",
    rqe: "33221 / 33222",
    city: "Juiz de Fora - MG".includes("Juiz de Fora"),

    hospitals: [
      {
        name: "Hospital Ortho Center",
        address: "Av. Brasil, 890",
      },
      {
        name: "Clínica Movimento",
        address: "Rua Halfeld, 455",
      },
    ],

    healthPlans: ["Unimed", "SulAmérica", "Particular"],

    aboutDoctor:
      "Ortopedista especializado em lesões esportivas e tratamentos articulares.",

    treatments: ["Lesões musculares", "Dor lombar", "Problemas articulares"],

    procedures: [
      "Infiltração articular",
      "Imobilizações",
      "Avaliação postural",
    ],

    contacts: [
      {
        type: "whatsapp",
        value: "(32) 99999-2211",
      },
      {
        type: "phone",
        value: "(32) 3232-7788",
      },
      {
        type: "email",
        value: "ortopedia@medsync.com",
      },
    ],

    faq: [
      {
        question: "Atende atletas?",
        answer: "Sim, com foco em medicina esportiva.",
      },
      {
        question: "Realiza exames?",
        answer: "Somente avaliações clínicas no consultório.",
      },
      {
        question: "Precisa de encaminhamento?",
        answer: "Não para consultas particulares.",
      },
    ],

    rating: "4.8",
    availabilityDate: "Ter-Sab",
    availabilityTime: "10h - 17h",
    image: require("../../assets/doctor3.avif"),
  },

  {
    id: 4,
    name: "Dr. Marcelo Andrade",
    specialty: "Odontologia",
    crm: "654321",
    crmCity: "ES",
    rqe: "11223 / 11224",
    city: "Vitória - ES",

    hospitals: [
      {
        name: "Clínica Sorriso Perfeito",
        address: "Av. Beira Mar, 410",
      },
      {
        name: "Odonto Premium",
        address: "Rua Sete de Setembro, 98",
      },
    ],

    healthPlans: ["OdontoPrev", "Amil Dental", "Particular"],

    aboutDoctor:
      "Dentista com experiência em estética dental e tratamentos preventivos.",

    treatments: ["Cáries", "Gengivite", "Clareamento dental"],

    procedures: ["Limpeza dental", "Canal", "Aplicação de flúor"],

    contacts: [
      {
        type: "whatsapp",
        value: "(27) 98877-6655",
      },
      {
        type: "phone",
        value: "(27) 3333-9900",
      },
      {
        type: "email",
        value: "dentista@medsync.com",
      },
    ],

    faq: [
      {
        question: "Faz clareamento dental?",
        answer: "Sim, realizamos clareamento a laser.",
      },
      {
        question: "Atende crianças?",
        answer: "Sim, atendimento odontopediátrico disponível.",
      },
      {
        question: "Aceita plano odontológico?",
        answer: "Sim, diversos convênios odontológicos.",
      },
    ],

    rating: "4.9",
    availabilityDate: "Qua-Sex",
    availabilityTime: "09h - 18h",
    image: require("../../assets/doctor4.avif"),
  },
];
