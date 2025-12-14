import { GraduationCap, HeartHandshake, Microscope, Star, Clock, ShieldCheck } from 'lucide-react';

export const WHATSAPP_LINK = "https://api.whatsapp.com/send?phone=5519995774342&text=Oi!%20%F0%9F%98%84%20Vim%20pelo%20Instagram%2C%20gostaria%20de%20agendar%20minha%20consulta%20e%20saber%20mais%20informa%C3%A7%C3%B5es%20%F0%9F%98%81";

export const IMAGES = {
  hero: "https://i.imgur.com/Ms1jDpv.png",
  about: "https://i.imgur.com/bkS4vef.png",
  results: [
    "https://i.imgur.com/vplG0g0.png",
    "https://i.imgur.com/KPXUZap.png",
    "https://i.imgur.com/B9ZxOLd.png",
    "https://i.imgur.com/Wd4hnYj.png",
    "https://i.imgur.com/JFVmqmS.png",
    "https://i.imgur.com/OIvBeQV.png",
  ],
  gallery: [
    "https://i.imgur.com/Ms1jDpv.png", // Reusing hero/about for "More Proof" as requested if distinct ones aren't available, but using provided list
    "https://i.imgur.com/bkS4vef.png",
  ]
};

export const FEATURES = [
  {
    icon: GraduationCap,
    title: "Especialista Mandic",
    description: "Formação de excelência pela Faculdade São Leopoldo Mandic."
  },
  {
    icon: HeartHandshake,
    title: "Atendimento Humanizado",
    description: "Você não é apenas um número. Cuidado e atenção em cada detalhe."
  },
  {
    icon: Microscope,
    title: "Tecnologia Moderna",
    description: "Tratamentos atualizados para resultados mais rápidos e confortáveis."
  },
  {
    icon: ShieldCheck,
    title: "Transparência Total",
    description: "Explico cada etapa do seu tratamento sem termos complicados."
  }
];

export const HOW_IT_WORKS = [
  {
    step: 1,
    title: "Toque no WhatsApp",
    description: "Clique no botão e inicie uma conversa direto comigo ou minha equipe."
  },
  {
    step: 2,
    title: "Agendamento Fácil",
    description: "Vamos encontrar o melhor horário para você em Americana ou Mogi Mirim."
  },
  {
    step: 3,
    title: "Avaliação Gratuita",
    description: "Venha ao consultório, faremos sua avaliação e tirarei todas as suas dúvidas."
  }
];