// Configure em produção. Não inclua chaves privadas neste arquivo.
globalThis.LuandaConfig = {
  // Destinos informados pelo proprietário; país + DDD + número, apenas dígitos.
  // Turmas e horários extraídos do cadastro existente, sujeitos à confirmação do professor.
  enrollment: {
    "japones": {
      "whatsapp": "5511993262125",
      "classes": [
        {
          "id": "geral",
          "label": "Capoeira — crianças, adolescentes e adultos",
          "schedules": [
            "Segundas e quartas — 10h",
            "Segundas e quartas — 21h"
          ]
        }
      ]
    },
    "baixinho": {
      "whatsapp": "5519996719087",
      "classes": [
        {
          "id": "geral",
          "label": "Capoeira — crianças, adolescentes e adultos",
          "schedules": [
            "Segundas e sextas — horário a confirmar com o professor"
          ]
        }
      ]
    },
    "sofrimento": {
      "whatsapp": "5519981141485",
      "classes": [
        {
          "id": "geral",
          "label": "Capoeira — a partir de 4 meses",
          "schedules": [
            "Terças e quintas — 19h"
          ]
        }
      ]
    },
    "gringo": {
      "whatsapp": "17135578022",
      "classes": [
        {
          "id": "infantil",
          "label": "Infantil",
          "schedules": [
            "Segundas e quartas — 18h às 19h"
          ]
        },
        {
          "id": "adultos",
          "label": "Adultos",
          "schedules": [
            "Segundas e quartas — 19h às 20h"
          ]
        }
      ]
    },
    "sombra": {
      "whatsapp": "5519998284279",
      "classes": [
        {
          "id": "infantil-3-5",
          "label": "Infantil — 3 a 5 anos",
          "schedules": [
            "Segundas, quartas e sextas — 18h"
          ]
        },
        {
          "id": "infantil-6-11",
          "label": "Infantil — 6 a 11 anos",
          "schedules": [
            "Segundas, quartas e sextas — 19h"
          ]
        },
        {
          "id": "a-partir-12",
          "label": "A partir de 12 anos",
          "schedules": [
            "Segundas, quartas e sextas — 20h"
          ]
        }
      ]
    },
    "gua": {
      "whatsapp": "5511939210880",
      "classes": [
        {
          "id": "infantojuvenil",
          "label": "Infantojuvenil — 5 a 15 anos",
          "schedules": [
            "Terças — 9h às 10h",
            "Terças — 13h30 às 14h30"
          ]
        }
      ]
    },
    "flavio": {
      "whatsapp": "5511997971804",
      "classes": [
        {
          "id": "infantil",
          "label": "Infantil",
          "schedules": [
            "Terças e quintas — 19h",
            "Sábados — 10h"
          ]
        },
        {
          "id": "adultos",
          "label": "Adultos",
          "schedules": [
            "Terças e quintas — 20h15",
            "Quartas — 20h30",
            "Sábados — 11h15"
          ]
        }
      ]
    }
  },
  // Origem: Videos professores/VID-20261109-WA0000 - Mestre Flavio.mp4. Ampliação Lanczos para 720 × 1280 e nitidez suave.
  // Sem áudio, H.264 de alta qualidade e faststart para reprodução na web.
  heroVideo: 'media/Videos/capa-720p.mp4',
  heroPoster: 'media/Videos/capa-poster.jpg',
  // Desktop: fluxo original sem recompressão, sem áudio e com faststart.
  heroVideoDesktop: 'media/Videos/capa-desktop-original.mp4',
  heroPosterDesktop: 'media/Videos/capa-desktop-poster.jpg',
  // Preencher somente após a revisão descrita em VIDEO_WORKFLOW.md.
  // Por ID: [{src:'media/Videos/Baixinho/aula-01.mp4', poster:'...', title:'Aula 1', reviewed:true}]
  // Chave ausente mantém os links atuais do Drive. [] não exibe vídeos desse professor.
  teacherVideos: {
    "japones": [
      {
        "src": "media/Videos/Japones/roda-01.mp4",
        "poster": "media/Videos/Japones/roda-01.jpg",
        "title": "Jogo de capoeira",
        "reviewed": true
      }
    ],
    "baixinho": [
      {
        "src": "media/Videos/Baixinho/treino-01.mp4",
        "poster": "media/Videos/Baixinho/treino-01.jpg",
        "title": "Treino coletivo na quadra",
        "reviewed": true
      }
    ],
    "sofrimento": [
      {
        "src": "media/Videos/Sofrimento/encontro-01.mp4",
        "poster": "media/Videos/Sofrimento/encontro-01.jpg",
        "title": "Registros do grupo",
        "reviewed": true
      }
    ],
    "gringo": [
      {
        "src": "media/Videos/Gringo/treino-01.mp4",
        "poster": "media/Videos/Gringo/treino-01.jpg",
        "title": "Treino de movimentos",
        "reviewed": true
      },
      {
        "src": "media/Videos/Gringo/musicalidade-infantil.mp4",
        "poster": "media/Videos/Gringo/musicalidade-infantil.jpg",
        "title": "Musicalidade e capoeira infantil",
        "reviewed": true
      },
      {
        "src": "media/Videos/Gringo/roda-01.mp4",
        "poster": "media/Videos/Gringo/roda-01.jpg",
        "title": "Jogo na roda",
        "reviewed": true
      }
    ],
    "sombra": [
      {
        "src": "media/Videos/Sombra/capoeira-bem-estar.mp4",
        "poster": "media/Videos/Sombra/capoeira-bem-estar.jpg",
        "title": "Capoeira e bem-estar",
        "reviewed": true
      }
    ],
    "gua": [
      {
        "src": "media/Videos/Guá/aulas-infantis-01.mp4",
        "poster": "media/Videos/Guá/aulas-infantis-01.jpg",
        "title": "Vivências de capoeira infantil",
        "reviewed": true
      }
    ],
    "flavio": [
      {
        "src": "media/Videos/Flavio/musicalidade-infantil.mp4",
        "poster": "media/Videos/Flavio/musicalidade-infantil.jpg",
        "title": "Musicalidade com pandeiros",
        "reviewed": true
      },
      {
        "src": "media/Videos/Flavio/maculele.mp4",
        "poster": "media/Videos/Flavio/maculele.jpg",
        "title": "Aula de maculelê",
        "reviewed": true
      },
      {
        "src": "media/Videos/Flavio/aula-infantil.mp4",
        "poster": "media/Videos/Flavio/aula-infantil.jpg",
        "title": "Capoeira infantil com atividades",
        "reviewed": true
      },
      {
        "src": "media/Videos/Flavio/roda-01.mp4",
        "poster": "media/Videos/Flavio/roda-01.jpg",
        "title": "Jogo de capoeira na roda",
        "reviewed": true
      },
      {
        "src": "media/Videos/Flavio/roda-02.mp4",
        "poster": "media/Videos/Flavio/roda-02.jpg",
        "title": "Roda e integração do grupo",
        "reviewed": true
      }
    ]
  },
  // Retratos locais. Posição e zoom ajustam o foco no rosto sem alterar os originais.
  portraits: {
    japones: {src:'media/Fotos/Contramestre japones.png',position:'50% 5%',zoom:1.5},
    baixinho: {src:'media/Fotos/Professor Baixinho.png',position:'100% 40%',zoom:1.5},
    sofrimento: {src:'media/Fotos/Contramestre Sofrimento.png',position:'50% 3%',zoom:1.5},
    gringo: {src:'media/Fotos/Contramestre Gringo.png',position:'45% 20%',zoom:1.4},
    sombra: {src:'media/Fotos/Contramestre Sombra.png',position:'45% 45%',zoom:1.2},
    gua: {src:'media/Fotos/Guá.png',position:'48% 25%',zoom:1.6},
    flavio: {src:'media/Fotos/Mestre Flavio.png',position:'48% 0%',zoom:1.05}
  }
};
