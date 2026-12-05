const initialGames = [
  {
    order: "001",
    title: "Hades",
    genre: "Roguelike · Ação · RPG",
    metacritic: "93/100 (Metacritic, PC)",
    awards:
      "Vencedor de: Melhor Jogo Independente e Melhor Jogo de Ação (2020) · Indicação em: Jogo do Ano (2020)",
    campaign: "24h",
    extras: "49h",
    played: "1h46min",
    status: "Em andamento",
  },
  {
    order: "002",
    title: "Stray",
    genre: "Aventura · Exploração · Plataforma",
    metacritic: "83/100 (Metacritic, PC)",
    awards:
      "Indicação em: Melhor Jogo Independente e Melhor Jogo Independente de Estreia (2022)",
    campaign: "5–6h",
    extras: "7h",
    played: "0h",
    status: "Não iniciado",
  },
  {
    order: "003",
    title: "A Plague Tale: Innocence",
    genre: "Ação · Aventura · Stealth",
    metacritic: "81/100 (Metacritic, PC)",
    awards: "Sem indicação",
    campaign: "8h",
    extras: "13h",
    played: "0h",
    status: "Não iniciado",
  },
  {
    order: "004",
    title: "Marvel's Spider-Man Remastered",
    genre: "Ação · Aventura · Mundo aberto",
    metacritic: "87/100 (Metacritic, PC)",
    awards: "Indicação em: categorias do jogo original (2018)",
    campaign: "18–20h",
    extras: "29h",
    played: "0h",
    status: "Não iniciado",
  },
  {
    order: "005",
    title: "Little Nightmares Enhanced Edition",
    genre: "Terror · Plataforma · Puzzle",
    metacritic: "A confirmar para esta edição",
    awards: "Sem indicação",
    campaign: "4h",
    extras: "5–6h",
    played: "0h",
    status: "Não iniciado",
  },
  {
    order: "006",
    title: "SOMA",
    genre: "Terror · Ficção científica · Aventura",
    metacritic: "84/100 (Metacritic, PC)",
    awards: "Sem indicação",
    campaign: "9h",
    extras: "11h",
    played: "0h",
    status: "Não iniciado",
  },
  {
    order: "007",
    title: "Resident Evil 4 (Remake)",
    genre: "Terror · Ação · Sobrevivência",
    metacritic: "93/100 (Metacritic, PS5)",
    awards:
      "Vencedor de: Melhor Áudio (2023) · Indicação em: Jogo do Ano (2023)",
    campaign: "13–16h",
    extras: "20–23h",
    played: "0h",
    status: "Não iniciado",
  },
  {
    order: "008",
    title: "The Alters",
    genre: "Sobrevivência · Estratégia · Aventura",
    metacritic: "85/100 (Metacritic, PC)",
    awards: "Indicação em: categorias do The Game Awards (2025)",
    campaign: "20h",
    extras: "29h",
    played: "0h",
    status: "Não iniciado",
  },
  {
    order: "009",
    title: "Ghost of Tsushima Director's Cut",
    genre: "Ação · Aventura · Mundo aberto",
    metacritic: "83/100 (Metacritic, PC)",
    awards: "Indicação em: categorias do The Game Awards (2020)",
    campaign: "25h",
    extras: "48h",
    played: "0h",
    status: "Não iniciado",
  },
  {
    order: "010",
    title: "Tell Me Why",
    genre: "Aventura narrativa · Escolhas",
    metacritic: "78/100 (Metacritic, PC)",
    awards: "Sem indicação",
    campaign: "9,5h",
    extras: "11h",
    played: "0h",
    status: "Não iniciado",
  },
  {
    order: "011",
    title: "God of War (2018)",
    genre: "Ação · Aventura · RPG",
    metacritic: "94/100 (Metacritic, PS4)",
    awards:
      "Vencedor de: Jogo do Ano, Melhor Direção e Melhor Narrativa (2018)",
    campaign: "20–21h",
    extras: "33h",
    played: "0h",
    status: "Não iniciado",
  },
  {
    order: "012",
    title: "Outlast",
    genre: "Terror · Sobrevivência · Stealth",
    metacritic: "80/100 (Metacritic, PC)",
    awards: "Sem indicação",
    campaign: "5h",
    extras: "6–7h",
    played: "0h",
    status: "Não iniciado",
  },
  {
    order: "013",
    title: "A Plague Tale: Requiem",
    genre: "Ação · Aventura · Stealth",
    metacritic: "82/100 (Metacritic, PS5)",
    awards: "Indicação em: Melhor Narrativa e Melhor Performance (2022)",
    campaign: "17h",
    extras: "20h",
    played: "0h",
    status: "Não iniciado",
  },
  {
    order: "014",
    title: "Marvel's Spider-Man: Miles Morales",
    genre: "Ação · Aventura · Mundo aberto",
    metacritic: "85/100 (Metacritic, PS5)",
    awards: "Indicado a categorias técnicas e acessibilidade (2020)",
    campaign: "8,5h",
    extras: "11,5h",
    played: "0h",
    status: "Não iniciado",
  },
  {
    order: "015",
    title: "Disco Elysium",
    genre: "RPG · Aventura narrativa · Investigação",
    metacritic: "91/100 (Metacritic, PC)",
    awards:
      "Vencedor de: Melhor Narrativa, Melhor RPG e outras categorias (2019)",
    campaign: "23,5h",
    extras: "33h",
    played: "0h",
    status: "Não iniciado",
  },
  {
    order: "016",
    title: "The Last of Us Part I",
    genre: "Ação · Aventura · Survival horror",
    metacritic: "89/100 (Metacritic, PS5)",
    awards: "Sem indicação própria ao TGA identificada para o remake",
    campaign: "15h",
    extras: "20h",
    played: "0h",
    status: "Não iniciado",
  },
  {
    order: "017",
    title: "Little Nightmares II",
    genre: "Terror · Plataforma · Puzzle",
    metacritic: "82/100 (Metacritic, PC)",
    awards: "Sem indicação",
    campaign: "4h",
    extras: "4h",
    played: "0h",
    status: "Não iniciado",
  },
  {
    order: "018",
    title: "Horizon Zero Dawn Remastered",
    genre: "Ação · RPG · Mundo aberto",
    metacritic: "A confirmar para a edição Remastered",
    awards: "Indicação em: categorias do jogo original (2017)",
    campaign: "25h",
    extras: "38h",
    played: "0h",
    status: "Não iniciado",
  },
  {
    order: "019",
    title: "Remothered: Tormented Fathers",
    genre: "Terror · Sobrevivência · Stealth",
    metacritic: "76/100 (Metacritic, PC)",
    awards: "Sem indicação",
    campaign: "6h",
    extras: "6,5h",
    played: "0h",
    status: "Não iniciado",
  },
  {
    order: "020",
    title: "Death Stranding Director's Cut",
    genre: "Ação · Aventura · Mundo aberto",
    metacritic: "85/100 (Metacritic, PS5)",
    awards: "Vencedor de: Melhor Direção de Jogo (2019)",
    campaign: "38–40h",
    extras: "60h",
    played: "0h",
    status: "Não iniciado",
  },
  {
    order: "021",
    title: "Dying Light",
    genre: "Ação · Terror · Sobrevivência",
    metacritic: "74/100 (Metacritic, PC)",
    awards: "Sem indicação",
    campaign: "18h",
    extras: "37h",
    played: "0h",
    status: "Não iniciado",
  },
  {
    order: "022",
    title: "The Last of Us Part II Remastered",
    genre: "Ação · Aventura · Survival horror",
    metacritic: "A confirmar para a edição Remastered",
    awards: "Vencedor de: Jogo do Ano e outras seis categorias (2020)",
    campaign: "23h",
    extras: "29h",
    played: "0h",
    status: "Não iniciado",
  },
  {
    order: "023",
    title: "Marvel's Spider-Man 2",
    genre: "Ação · Aventura · Mundo aberto",
    metacritic: "90/100 (Metacritic, PS5)",
    awards: "Indicação em: Jogo do Ano e outras categorias (2023)",
    campaign: "20h",
    extras: "25–30h",
    played: "0h",
    status: "Não iniciado",
  },
  {
    order: "024",
    title: "Kingdom Two Crowns",
    genre: "Estratégia · Gerenciamento · Tower defense",
    metacritic: "85/100 (Metacritic, PC)",
    awards: "Sem indicação",
    campaign: "21,5h",
    extras: "29h",
    played: "0h",
    status: "Não iniciado",
  },
  {
    order: "025",
    title: "Black Myth: Wukong",
    genre: "Ação · RPG · Soulslike",
    metacritic: "81/100 (Metacritic, PC)",
    awards: "Indicação em: Jogo do Ano e outras categorias (2024)",
    campaign: "35–40h",
    extras: "48–50h",
    played: "0h",
    status: "Não iniciado",
  },
  {
    order: "026",
    title: "Outlast 2",
    genre: "Terror · Sobrevivência · Stealth",
    metacritic: "68/100 (Metacritic, PC)",
    awards: "Sem indicação",
    campaign: "8h",
    extras: "9h",
    played: "0h",
    status: "Não iniciado",
  },
  {
    order: "027",
    title: "Horizon Forbidden West — Edição Completa",
    genre: "Ação · RPG · Mundo aberto",
    metacritic: "88/100 (Metacritic, PS5)",
    awards: "Indicação em: categorias do jogo original (2022)",
    campaign: "47h",
    extras: "73h",
    played: "0h",
    status: "Não iniciado",
  },
  {
    order: "028",
    title: "Clair Obscur: Expedition 33",
    genre: "RPG · Turnos · Aventura",
    metacritic: "92/100 (Metacritic, PC; referência 2025)",
    awards: "Vencedor de: Jogo do Ano e outras oito categorias (2025)",
    campaign: "30h",
    extras: "47h",
    played: "0h",
    status: "Não iniciado",
  },
  {
    order: "029",
    title: "God of War Ragnarök",
    genre: "Ação · Aventura · RPG",
    metacritic: "94/100 (Metacritic, PS5)",
    awards: "Indicado a Jogo do Ano e várias categorias em 2022",
    campaign: "26,5h",
    extras: "41h",
    played: "0h",
    status: "Não iniciado",
  },
  {
    order: "030",
    title: "Starfield",
    genre: "RPG · Ficção científica · Mundo aberto",
    metacritic: "83/100 (Metacritic, PC)",
    awards: "Indicação em: Melhor RPG (2023)",
    campaign: "20–30h",
    extras: "50–60h",
    played: "0h",
    status: "Não iniciado",
  },
  {
    order: "031",
    title: "Red Dead Redemption 2",
    genre: "Ação · Aventura · Mundo aberto",
    metacritic: "97/100 (Metacritic, PS4)",
    awards:
      "Vencedor de: Melhor Narrativa e Melhor Trilha Sonora (2018) · Indicação em: Jogo do Ano (2018)",
    campaign: "51h",
    extras: "85h",
    played: "0h",
    status: "Não iniciado",
  },
  {
    order: "032",
    title: "GTA V Enhanced",
    genre: "Ação · Aventura · Mundo aberto",
    metacritic: "97/100 (Metacritic, PS3; jogo original)",
    awards: "Vencedor de: Jogo do Ano no VGX (2013)",
    campaign: "32h",
    extras: "51h",
    played: "0h",
    status: "Não iniciado",
  },
  {
    order: "033",
    title: "The Witcher 3: Wild Hunt Remastered",
    genre: "RPG · Ação · Mundo aberto",
    metacritic: "93/100 (Metacritic, PC; jogo original)",
    awards: "Vencedor de: Melhor RPG (2015) · Indicação em: Jogo do Ano (2015)",
    campaign: "57h",
    extras: "123h",
    played: "0h",
    status: "Não iniciado",
  },
  {
    order: "034",
    title: "007 First Light",
    genre: "Ação · Aventura · Espionagem",
    metacritic: "A confirmar",
    awards: "Indicação em: Melhor Narrativa (2026)",
    campaign: "18–20h",
    extras: "25h",
    played: "0h",
    status: "Não iniciado",
  },
  {
    order: "035",
    title: "PRAGMATA",
    genre: "Ação · Aventura · Ficção científica",
    metacritic: "A confirmar",
    awards: "Indicação em: Melhor Direção de Jogo (2026)",
    campaign: "10–12h",
    extras: "15–20h",
    played: "0h",
    status: "Não iniciado",
  },
  {
    order: "036",
    title: "CONTROL Resonant",
    genre: "Ação · Aventura · Sobrenatural",
    metacritic: "A confirmar",
    awards:
      "Indicação em: Melhor Direção, Narrativa, Direção de Arte e Áudio (2026)",
    campaign: "23–25h",
    extras: "32–35h",
    played: "0h",
    status: "Não iniciado",
  },
  {
    order: "037",
    title: "No Man's Sky",
    genre: "Exploração · Sobrevivência · Sandbox",
    metacritic: "71/100 (Metacritic, PC; lançamento original)",
    awards: "Indicação em: Melhor Jogo Contínuo e Suporte à Comunidade",
    campaign: "30h",
    extras: "50–60h",
    played: "0h",
    status: "Não iniciado",
  },
  {
    order: "038",
    title: "Surviving Mars",
    genre: "Estratégia · Construção · Simulação",
    metacritic: "76/100 (Metacritic, PC)",
    awards: "Sem indicação",
    campaign: "22,5h",
    extras: "47,5h",
    played: "0h",
    status: "Não iniciado",
  },
];
const gameAwardSeedByTitle = {
  Hades: [
    {
      ceremonyYear: 2020,
      category: "Melhor Jogo Independente",
      result: "WINNER",
      sourceUrl: "https://thegameawards.com/rewind/year-2020",
    },
    {
      ceremonyYear: 2020,
      category: "Melhor Jogo de Ação",
      result: "WINNER",
      sourceUrl: "https://thegameawards.com/rewind/year-2020",
    },
  ],
  Stray: [
    {
      ceremonyYear: 2022,
      category: "Melhor Jogo Independente",
      result: "WINNER",
      sourceUrl: "https://thegameawards.com/rewind/year-2022",
    },
    {
      ceremonyYear: 2022,
      category: "Melhor Jogo Independente de Estreia",
      result: "WINNER",
      sourceUrl: "https://thegameawards.com/rewind/year-2022",
    },
  ],
  "Tell Me Why": [
    {
      ceremonyYear: 2020,
      category: "Games for Impact",
      result: "WINNER",
      sourceUrl: "https://thegameawards.com/rewind/year-2020",
    },
  ],
  "God of War (2018)": [
    {
      ceremonyYear: 2018,
      category: "Jogo do Ano",
      result: "WINNER",
      sourceUrl: "https://thegameawards.com/rewind/year-2018",
    },
    {
      ceremonyYear: 2018,
      category: "Melhor Direção de Jogo",
      result: "WINNER",
      sourceUrl: "https://thegameawards.com/rewind/year-2018",
    },
    {
      ceremonyYear: 2018,
      category: "Melhor Jogo de Ação/Aventura",
      result: "WINNER",
      sourceUrl: "https://thegameawards.com/rewind/year-2018",
    },
  ],
  "Disco Elysium": [
    {
      ceremonyYear: 2019,
      category: "Melhor Narrativa",
      result: "WINNER",
      sourceUrl: "https://thegameawards.com/rewind/year-2019",
    },
    {
      ceremonyYear: 2019,
      category: "Melhor Jogo Independente",
      result: "WINNER",
      sourceUrl: "https://thegameawards.com/rewind/year-2019",
    },
    {
      ceremonyYear: 2019,
      category: "Melhor RPG",
      result: "WINNER",
      sourceUrl: "https://thegameawards.com/rewind/year-2019",
    },
    {
      ceremonyYear: 2019,
      category: "Fresh Indie Game",
      result: "WINNER",
      sourceUrl: "https://thegameawards.com/rewind/year-2019",
    },
  ],
  "The Last of Us Part II Remastered": [
    {
      ceremonyYear: 2020,
      category: "Jogo do Ano",
      result: "WINNER",
      sourceUrl: "https://thegameawards.com/rewind/year-2020",
    },
    {
      ceremonyYear: 2020,
      category: "Melhor Direção de Jogo",
      result: "WINNER",
      sourceUrl: "https://thegameawards.com/rewind/year-2020",
    },
    {
      ceremonyYear: 2020,
      category: "Melhor Narrativa",
      result: "WINNER",
      sourceUrl: "https://thegameawards.com/rewind/year-2020",
    },
    {
      ceremonyYear: 2020,
      category: "Melhor Design de Áudio",
      result: "WINNER",
      sourceUrl: "https://thegameawards.com/rewind/year-2020",
    },
    {
      ceremonyYear: 2020,
      category: "Inovação em Acessibilidade",
      result: "WINNER",
      sourceUrl: "https://thegameawards.com/rewind/year-2020",
    },
    {
      ceremonyYear: 2020,
      category: "Melhor Jogo de Ação/Aventura",
      result: "WINNER",
      sourceUrl: "https://thegameawards.com/rewind/year-2020",
    },
    {
      ceremonyYear: 2020,
      category: "Melhor Performance",
      result: "WINNER",
      sourceUrl: "https://thegameawards.com/rewind/year-2020",
    },
  ],
  "Ghost of Tsushima Director's Cut": [
    {
      ceremonyYear: 2020,
      category: "Melhor Direção de Arte",
      result: "WINNER",
      sourceUrl: "https://thegameawards.com/rewind/year-2020",
    },
  ],
  "Death Stranding Director's Cut": [
    {
      ceremonyYear: 2019,
      category: "Melhor Direção de Jogo",
      result: "WINNER",
      sourceUrl: "https://thegameawards.com/rewind/year-2019",
    },
    {
      ceremonyYear: 2019,
      category: "Melhor Trilha Sonora e Música",
      result: "WINNER",
      sourceUrl: "https://thegameawards.com/rewind/year-2019",
    },
  ],
  "God of War Ragnarök": [
    {
      ceremonyYear: 2022,
      category: "Melhor Narrativa",
      result: "WINNER",
      sourceUrl: "https://thegameawards.com/rewind/year-2022",
    },
    {
      ceremonyYear: 2022,
      category: "Melhor Trilha Sonora e Música",
      result: "WINNER",
      sourceUrl: "https://thegameawards.com/rewind/year-2022",
    },
    {
      ceremonyYear: 2022,
      category: "Melhor Design de Áudio",
      result: "WINNER",
      sourceUrl: "https://thegameawards.com/rewind/year-2022",
    },
    {
      ceremonyYear: 2022,
      category: "Melhor Performance",
      result: "WINNER",
      sourceUrl: "https://thegameawards.com/rewind/year-2022",
    },
    {
      ceremonyYear: 2022,
      category: "Inovação em Acessibilidade",
      result: "WINNER",
      sourceUrl: "https://thegameawards.com/rewind/year-2022",
    },
    {
      ceremonyYear: 2022,
      category: "Melhor Jogo de Ação/Aventura",
      result: "WINNER",
      sourceUrl: "https://thegameawards.com/rewind/year-2022",
    },
  ],
  "Red Dead Redemption 2": [
    {
      ceremonyYear: 2018,
      category: "Melhor Narrativa",
      result: "WINNER",
      sourceUrl: "https://thegameawards.com/rewind/year-2018",
    },
    {
      ceremonyYear: 2018,
      category: "Melhor Trilha Sonora e Música",
      result: "WINNER",
      sourceUrl: "https://thegameawards.com/rewind/year-2018",
    },
    {
      ceremonyYear: 2018,
      category: "Melhor Design de Áudio",
      result: "WINNER",
      sourceUrl: "https://thegameawards.com/rewind/year-2018",
    },
    {
      ceremonyYear: 2018,
      category: "Melhor Performance",
      result: "WINNER",
      sourceUrl: "https://thegameawards.com/rewind/year-2018",
    },
  ],
  "No Man's Sky": [
    {
      ceremonyYear: 2020,
      category: "Melhor Jogo Contínuo",
      result: "WINNER",
      sourceUrl: "https://thegameawards.com/rewind/year-2020",
    },
    {
      ceremonyYear: 2025,
      category: "Melhor Jogo Contínuo",
      result: "WINNER",
      sourceUrl: "https://thegameawards.com/rewind/year-2025",
    },
  ],
  "Black Myth: Wukong": [
    {
      ceremonyYear: 2024,
      category: "Melhor Jogo de Ação",
      result: "WINNER",
      sourceUrl: "https://thegameawards.com/rewind/year-2024",
    },
    {
      ceremonyYear: 2024,
      category: "Players' Voice",
      result: "WINNER",
      sourceUrl: "https://thegameawards.com/rewind/year-2024",
    },
  ],
  "Clair Obscur: Expedition 33": [
    ...[
      "Jogo do Ano",
      "Melhor Direção de Jogo",
      "Melhor Narrativa",
      "Melhor Direção de Arte",
      "Melhor Trilha Sonora e Música",
      "Melhor Performance",
      "Melhor Jogo Independente",
      "Melhor Jogo Independente de Estreia",
      "Melhor RPG",
    ].map((category) => ({
      ceremonyYear: 2025,
      category,
      result: "WINNER",
      sourceUrl: "https://thegameawards.com/rewind/year-2025",
    })),
  ],
  "007 First Light": [
    "Jogo do Ano",
    "Melhor Narrativa",
    "Melhor Jogo de Ação/Aventura",
    "Melhor Performance",
  ].map((category) => ({
    ceremonyYear: 2026,
    category,
    result: "NOMINATED",
    sourceUrl: "https://thegameawards.com/categories",
  })),
  PRAGMATA: ["Melhor Jogo de Ação/Aventura", "Melhor Direção de Jogo"].map(
    (category) => ({
      ceremonyYear: 2026,
      category,
      result: "NOMINATED",
      sourceUrl: "https://thegameawards.com/categories",
    }),
  ),
  "CONTROL Resonant": [
    "Jogo do Ano",
    "Melhor Jogo de Ação/Aventura",
    "Melhor Narrativa",
    "Melhor Direção de Arte",
    "Melhor Design de Áudio",
    "Melhor Direção de Jogo",
  ].map((category) => ({
    ceremonyYear: 2026,
    category,
    result: "NOMINATED",
    sourceUrl: "https://thegameawards.com/categories",
  })),
  "No Man's Sky": ["Melhor Jogo Contínuo", "Melhor Suporte à Comunidade"].map(
    (category) => ({
      ceremonyYear: 2026,
      category,
      result: "NOMINATED",
      sourceUrl: "https://thegameawards.com/categories",
    }),
  ),
  "The Witcher 3: Wild Hunt Remastered": [
    "Melhor Jogo Contínuo",
    "Melhor Suporte à Comunidade",
  ].map((category) => ({
    ceremonyYear: 2026,
    category,
    result: "NOMINATED",
    sourceUrl: "https://thegameawards.com/categories",
  })),
  "The Wolf Among Us": [
    {
      ceremonyYear: 2014,
      category: "Melhor Narrativa",
      result: "NOMINATED",
      sourceUrl: "https://www.mobygames.com/game/63185/the-wolf-among-us/",
    },
    {
      ceremonyYear: 2014,
      category: "Melhor Performance — Adam Harrington como Bigby Wolf",
      result: "NOMINATED",
      sourceUrl: "https://www.mobygames.com/game/63185/the-wolf-among-us/",
    },
  ],
};
const gameMetadataSeedByTitle = {
  "The Wolf Among Us": {
    steamAppId: 250320,
    metacritic: "80/100 (Metacritic · PC)",
    metacriticPlatform: "PC",
    metacriticUrl:
      "https://www.metacritic.com/game/the-wolf-among-us/critic-reviews/?platform=pc",
    sourceUrl: "https://store.steampowered.com/app/250320/The_Wolf_Among_Us/",
  },
};
function normalizeGameRecord(game) {
  const current = Array.isArray(game?.gameAwards) ? game.gameAwards : [];
  const isWolf =
    String(game?.title || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLocaleLowerCase("pt-BR") === "the wolf among us";
  const seed =
    game?.gameAwardsSeedVersion >= 3
      ? []
      : game?.gameAwardsSeedVersion >= 2
        ? isWolf
          ? gameAwardSeedByTitle["The Wolf Among Us"] || []
          : []
        : gameAwardSeedByTitle[String(game?.title || "")] || [];
  const awards = [...current, ...seed]
    .map((item) => ({
      ceremonyYear: Number(item.ceremonyYear),
      category: String(item.category || "").trim(),
      result: item.result === "WINNER" ? "WINNER" : "NOMINATED",
      ...(item.sourceUrl ? { sourceUrl: String(item.sourceUrl) } : {}),
    }))
    .filter((item) => item.ceremonyYear && item.category);
  const unique = awards.filter(
    (item, index, list) =>
      list.findIndex(
        (x) =>
          x.ceremonyYear === item.ceremonyYear &&
          x.category.toLocaleLowerCase("pt-BR") ===
            item.category.toLocaleLowerCase("pt-BR"),
      ) === index,
  );
  const metadata = gameMetadataSeedByTitle[String(game?.title || "")] || {};
  const normalized = { ...metadata, ...game };
  if (metadata.sourceUrl && !game?.sourceUrl)
    normalized.sourceUrl = metadata.sourceUrl;
  if (metadata.steamAppId && !game?.steamAppId)
    normalized.steamAppId = metadata.steamAppId;
  if (
    metadata.metacritic &&
    (!game?.metacritic ||
      /^(a confirmar|não informado)$/i.test(String(game.metacritic)) ||
      !String(game.metacritic).toLocaleLowerCase("pt-BR").includes("pc"))
  ) {
    normalized.metacritic = metadata.metacritic;
    normalized.metacriticPlatform = metadata.metacriticPlatform;
    normalized.metacriticUrl = metadata.metacriticUrl;
  }
  return { ...normalized, gameAwards: unique, gameAwardsSeedVersion: 3 };
}
async function gtSteamApi(type, params = {}) {
  const id = Number(params.id || 0);
  const endpoint =
    type === "details"
      ? `https://store.steampowered.com/api/appdetails?appids=${id}&cc=us&l=english`
      : type === "search"
        ? `https://store.steampowered.com/api/storesearch/?term=${encodeURIComponent(params.term || "")}&l=english&cc=us`
        : `https://store.steampowered.com/api/featuredcategories/?cc=br&l=portuguese`;
  if (location.protocol === "file:")
    throw new Error(
      "Abra o projeto com node server.js para consultar a Steam.",
    );
  if (location.protocol !== "file:") {
    try {
      const url = new URL("/api/steam", location.href);
      url.searchParams.set("type", type);
      if (id) url.searchParams.set("id", String(id));
      if (params.term) url.searchParams.set("term", params.term);
      const response = await fetch(url);
      if (response.ok) return await response.json();
    } catch (e) {}
  }
  const response = await fetch(endpoint);
  if (!response.ok) throw new Error("A Steam não respondeu.");
  const raw = await response.json();
  return type === "details" ? raw[String(id)]?.data || null : raw;
}
async function gtMetacriticLookup(title) {
  if (location.protocol === "file:") return null;
  const url = new URL("/api/metacritic", location.href);
  url.searchParams.set("title", title);
  const response = await fetch(url);
  if (!response.ok) throw new Error("Metacritic indisponível.");
  return response.json();
}
let games = initialGames.map((g) => normalizeGameRecord({ ...g, progress: 0 }));
try {
  const saved = JSON.parse(localStorage.getItem("projetoGamerData") || "null");
  if (Array.isArray(saved)) {
    if (saved.length && saved[0] && saved[0].title) {
      games = saved.map((g, i) => {
        const history = Array.isArray(g.completionHistory)
          ? g.completionHistory
          : [];
        if (
          !history.length &&
          ["Zerado", "Fazendo extras", "Rejogando"].includes(g.status) &&
          g.completionDate
        )
          history.push({
            number: 1,
            played: g.played || "0h",
            date: g.completionDate,
            days: g.daysToComplete || null,
          });
        return normalizeGameRecord({
          ...g,
          extraPlayed: g.extraPlayed || "0h",
          extraByCompletion:
            g.extraByCompletion ||
            (g.extraPlayed && history.length
              ? { [String(history.length)]: g.extraPlayed }
              : {}),
          replayPlayed: g.replayPlayed || "0h",
          completionHistory: history,
          progress: Number(g.progress) || 0,
          order: String(i + 1).padStart(3, "0"),
        });
      });
    } else {
      games = games.map((g, i) =>
        saved[i]
          ? {
              ...g,
              played: saved[i].played ?? g.played,
              status: saved[i].status ?? g.status,
              progress: Number(saved[i].progress) || 0,
            }
          : g,
      );
    }
  }
} catch (e) {}
let selected = 0,
  filterMode = "todos";
function save() {
  try {
    games.forEach((g, i) => (g.order = String(i + 1).padStart(3, "0")));
    localStorage.setItem("projetoGamerData", JSON.stringify(games));
  } catch (e) {}
}
function hours(s) {
  const h = (String(s).match(/(\d+(?:[.,]\d+)?)h/) || [])[1];
  const m = (String(s).match(/(\d+)min/) || [])[1];
  return (h ? parseFloat(h.replace(",", ".")) : 0) + (m ? Number(m) / 60 : 0);
}
function format(n) {
  const h = Math.floor(n + 1e-8),
    m = Math.round((n - h) * 60);
  return h ? (m ? `${h}h ${m}min` : `${h}h`) : `${m}min`;
}
function status(g) {
  return g.status || "Não iniciado";
}
function renderStats() {
  let total = games.reduce((a, g) => a + hours(g.played), 0);
  const totalEl = document.getElementById("total"),
    startedEl = document.getElementById("started"),
    finishedEl = document.getElementById("finished");
  if (totalEl) totalEl.textContent = format(total);
  if (startedEl)
    startedEl.textContent = games.filter((g) =>
      ["Em andamento", "Rejogando", "Fazendo extras"].includes(status(g)),
    ).length;
  if (finishedEl)
    finishedEl.textContent = games.filter((g) => status(g) === "Zerado").length;
}
function renderList() {
  let q = document.getElementById("search").value.toLowerCase();
  let arr = games.filter((g) => {
    let st = status(g);
    let ok =
      filterMode === "todos" ||
      (filterMode === "andamento" && st === "Em andamento") ||
      (filterMode === "nao" && st === "Não iniciado") ||
      (filterMode === "zerados" && st === "Zerado");
    return ok && (g.title + " " + g.genre).toLowerCase().includes(q);
  });
  document.getElementById("count").textContent =
    arr.length + " de " + games.length + " títulos";
  document.getElementById("library-total").textContent =
    games.length + " jogos na coleção";
  document.getElementById("list").innerHTML =
    arr
      .map((g) => {
        const i = games.indexOf(g),
          st = status(g),
          level =
            st === "Zerado"
              ? 3
              : Math.min(
                  3,
                  Math.max(0, Math.round((Number(g.progress) || 0) / 25)),
                );
        const label =
          st === "Zerado"
            ? "Zerado"
            : st === "Não iniciado"
              ? "Não iniciado"
              : st === "Desistiu"
                ? "Desistiu"
                : st === "Pausado"
                  ? "Pausado"
                  : st === "Rejogando"
                    ? "Rejogando"
                    : st === "Fazendo extras"
                      ? "Fazendo extras"
                      : "Em andamento";
        return `<div class="gameitem ${i === selected ? "selected" : ""} ${["Em andamento", "Rejogando", "Fazendo extras"].includes(st) ? "current-game" : ""}" draggable="true" data-game-index="${i}" ondragstart="dragGameStart(event,${i})" ondragover="dragGameOver(event)" ondrop="dropGame(event,${i})" ondragend="dragGameEnd(event)">
          <span class="num">${String(i + 1).padStart(3, "0")}
          </span>
          <button class="game-select" onclick="selectGame(${i})" type="button">
          <span class="ginfo">
          <b>${escapeHtml(g.title)}
          </b>
          </span>
          <span class="game-state">
          <span class="state-label ${st === "Desistiu" ? "abandoned-state" : st === "Pausado" ? "paused-state" : st === "Rejogando" ? "replay-state" : st === "Fazendo extras" ? "extras-state" : ""}">${label}
          </span>${
            st !== "Não iniciado"
              ? `<span class="mini-progress" title="Clique para atualizar: 25%, 50% ou 75%" aria-label="${st === "Zerado" ? "100" : level * 25}% concluído" onclick="event.stopPropagation();cycleProgress(${i})">
          <i class="${level >= 1 ? "filled" : ""}">
          </i>
          <i class="${level >= 2 ? "filled" : ""}">
          </i>
          <i class="${level >= 3 ? "filled" : ""}">
          </i>
          </span>`
              : ""
          }${st === "Em andamento" ? '<span class="current-label">Jogando agora</span>' : ""}
          </span>
          </button>
          <span class="row-tools">${
            st === "Não iniciado" || st === "Zerado"
              ? `<button class="start-icon" type="button" title="${st === "Zerado" ? "Rejogar" : "Iniciar jogo"}" aria-label="${st === "Zerado" ? "Rejogar" : "Iniciar"} ${escapeHtml(g.title)}" onclick="event.stopPropagation();startGame(${i})">
          <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M8 5.8v12.4L18 12z"/>
          </svg>
          </button>`
              : st === "Em andamento"
                ? `<button class="reset-status-icon" type="button" title="Voltar para Não iniciado" aria-label="Resetar registro de ${escapeHtml(g.title)}" onclick="event.stopPropagation();resetStartedGame(${i})">
          <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M20 7v5h-5M4.8 9a7.5 7.5 0 0 1 12.7-2L20 12M4 17v-5h5m10.2 3a7.5 7.5 0 0 1-12.7 2L4 12"/>
          </svg>
          </button>`
                : ""
          }
          <span class="drag-handle" title="Arraste para mudar a posição" aria-label="Arrastar para reordenar">⠿
          </span>
          <button class="delete-game" type="button" title="Excluir jogo" aria-label="Excluir ${escapeHtml(g.title)}" onclick="event.stopPropagation();deleteGame(${i})">
          <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3 6h18M8 6V4h8v2m3 0-.9 14H5.9L5 6m4 4v7m6-7v7"/>
          </svg>
          </button>
          </span>
          </div>`;
      })
      .join("") || '<div class="empty">Nenhum jogo encontrado.</div>';
}
let draggedGameIndex = null;
function cycleProgress(index) {
  const g = games[index];
  if (status(g) === "Zerado") return;
  const next = [0, 25, 50, 75][
    ([0, 25, 50, 75].indexOf(Number(g.progress)) + 1) % 4
  ];
  g.progress = next;
  if (next > 0) {
    g.status = "Em andamento";
    if (!g.startDate) g.startDate = localISODate();
  } else if (!hours(g.played)) {
    g.status = "Não iniciado";
  }
  save();
  renderStats();
  renderList();
}
function dragGameStart(event, index) {
  draggedGameIndex = index;
  event.dataTransfer.effectAllowed = "move";
  event.dataTransfer.setData("text/plain", String(index));
  event.currentTarget.classList.add("dragging");
}
function dragGameOver(event) {
  event.preventDefault();
  event.dataTransfer.dropEffect = "move";
  const row = event.target.closest(".gameitem");
  if (row) row.classList.add("drag-over");
}
function dropGame(event, targetIndex) {
  event.preventDefault();
  event.stopPropagation();
  const source =
    draggedGameIndex !== null
      ? draggedGameIndex
      : Number(event.dataTransfer.getData("text/plain"));
  if (
    !Number.isInteger(source) ||
    source < 0 ||
    source >= games.length ||
    source === targetIndex
  )
    return;
  const [moved] = games.splice(source, 1);
  games.splice(targetIndex, 0, moved);
  games.forEach((g, i) => (g.order = String(i + 1).padStart(3, "0")));
  selected = games.indexOf(moved);
  save();
  renderStats();
  renderList();
}
function dragGameEnd(event) {
  draggedGameIndex = null;
  document
    .querySelectorAll(".gameitem")
    .forEach((el) => el.classList.remove("dragging", "drag-over"));
}

function escapeHtml(value) {
  return String(value ?? "").replace(
    /[&<>"']/g,
    (ch) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        ch
      ],
  );
}
function enterProject() {
  const workspace = document.getElementById("workspace");
  if (workspace) workspace.classList.add("visible");
  navigateTo("dashboard");
}
function showLibrary() {
  document.getElementById("detail-view").classList.remove("active");
  document.getElementById("library-view").style.display = "block";
  document.getElementById("search").style.visibility = "visible";
  renderList();
}
function selectGame(i) {
  selected = i;
  document.getElementById("library-view").style.display = "none";
  document.getElementById("search").style.visibility = "hidden";
  document.getElementById("detail-view").classList.add("active");
  renderDetail();
  window.scrollTo({ top: 0, behavior: "smooth" });
}
const steamCoverIds = {
  Hades: 1145360,
  Stray: 1332010,
  "A Plague Tale: Innocence": 752590,
  "Marvel's Spider-Man Remastered": 1817070,
  "Little Nightmares Enhanced Edition": 424840,
  SOMA: 282140,
  "Resident Evil 4 (Remake)": 2050650,
  "The Alters": 1601570,
  "Ghost of Tsushima Director's Cut": 2215430,
  "Tell Me Why": 1180660,
  "God of War (2018)": 1593500,
  Outlast: 238320,
  "A Plague Tale: Requiem": 1182900,
  "Marvel's Spider-Man: Miles Morales": 1817190,
  "Disco Elysium": 632360,
  "The Last of Us Part I": 1888930,
  "Little Nightmares II": 860510,
  "Horizon Zero Dawn Remastered": 2561580,
  "Remothered: Tormented Fathers": 633360,
  "Death Stranding Director's Cut": 1850570,
  "Dying Light": 239140,
  "The Last of Us Part II Remastered": 2531310,
  "Marvel's Spider-Man 2": 2651280,
  "Kingdom Two Crowns": 701160,
  "Black Myth: Wukong": 2358720,
  "Outlast 2": 414700,
  "Horizon Forbidden West — Edição Completa": 2420110,
  "Clair Obscur: Expedition 33": 1903340,
  "God of War Ragnarök": 2322010,
  Starfield: 1716740,
  "Red Dead Redemption 2": 1174180,
  "GTA V Enhanced": 271590,
  "The Witcher 3: Wild Hunt Remastered": 292030,
  "No Man's Sky": 275850,
  "Surviving Mars": 464920,
};
const coverCache = {};
const wikipediaGamePages = {
  Hades: "Hades (video game)",
  Stray: "Stray (video game)",
  "A Plague Tale: Innocence": "A Plague Tale: Innocence",
  "Marvel's Spider-Man Remastered": "Spider-Man (2018 video game)",
  "Little Nightmares Enhanced Edition": "Little Nightmares",
  SOMA: "Soma (video game)",
  "Resident Evil 4 (Remake)": "Resident Evil 4 (2023 video game)",
  "The Alters": "The Alters",
  "Ghost of Tsushima Director's Cut": "Ghost of Tsushima",
  "Tell Me Why": "Tell Me Why (video game)",
  Hades: "Hades (video game)",
  "God of War (2018)": "God of War (2018 video game)",
  Outlast: "Outlast (video game)",
  "A Plague Tale: Requiem": "A Plague Tale: Requiem",
  "Marvel's Spider-Man: Miles Morales": "Spider-Man: Miles Morales",
  "Disco Elysium": "Disco Elysium",
  "The Last of Us Part I": "The Last of Us",
  "Little Nightmares II": "Little Nightmares II",
  "Horizon Zero Dawn Remastered": "Horizon Zero Dawn",
  "Remothered: Tormented Fathers": "Remothered: Tormented Fathers",
  "Death Stranding Director's Cut": "Death Stranding",
  "Dying Light": "Dying Light (video game)",
  "The Last of Us Part II Remastered": "The Last of Us Part II",
  "Marvel's Spider-Man 2": "Spider-Man 2 (2023 video game)",
  "Kingdom Two Crowns": "Kingdom Two Crowns",
  "Black Myth: Wukong": "Black Myth: Wukong",
  "Outlast 2": "Outlast 2",
  "Horizon Forbidden West — Edição Completa": "Horizon Forbidden West",
  "Clair Obscur: Expedition 33": "Clair Obscur: Expedition 33",
  "God of War Ragnarök": "God of War Ragnarök",
  Starfield: "Starfield (video game)",
  "Red Dead Redemption 2": "Red Dead Redemption 2",
  "GTA V Enhanced": "Grand Theft Auto V",
  "The Witcher 3: Wild Hunt Remastered": "The Witcher 3: Wild Hunt",
  "007 First Light": "007 First Light",
  PRAGMATA: "Pragmata",
  "CONTROL Resonant": "Control Resonant",
  "No Man's Sky": "No Man's Sky",
  "Surviving Mars": "Surviving Mars",
};
async function loadCover(g) {
  const img = document.getElementById("game-cover"),
    fallback = document.getElementById("cover-fallback");
  if (!img || !fallback) return;
  const title = g.title;
  fallback.style.display = "flex";
  fallback.textContent = title;
  img.style.display = "none";
  img.onload = () => {
    img.style.display = "block";
    fallback.style.display = "none";
  };
  img.onerror = () => {
    img.style.display = "none";
    fallback.style.display = "flex";
  };
  if (coverCache[title]) {
    img.src = coverCache[title];
    return;
  }
  const page = wikipediaGamePages[title] || title;
  try {
    const api =
      "https://en.wikipedia.org/w/api.php?action=query&titles=" +
      encodeURIComponent(page) +
      "&prop=pageimages&format=json&pithumbsize=900&origin=*";
    const response = await fetch(api);
    if (!response.ok) throw new Error("Image lookup failed");
    const data = await response.json();
    const pages = Object.values(data.query?.pages || {});
    const pageData = pages.find((x) => x.thumbnail?.source);
    if (!pageData) throw new Error("No image available");
    coverCache[title] = pageData.thumbnail.source;
    img.src = coverCache[title];
  } catch (error) {
    fallback.style.display = "flex";
    fallback.textContent = title;
  }
}
function localISODate() {
  const d = new Date(),
    offset = d.getTimezoneOffset();
  return new Date(d.getTime() - offset * 60000).toISOString().slice(0, 10);
}
function formatDate(value) {
  if (!value) return "—";
  const [y, m, d] = value.split("-");
  return `${d}/${m}/${y}`;
}
function startGame(index = selected) {
  selected = index;
  const g = games[selected];
  if (!g) return;
  const modal = document.createElement("div");
  modal.id = "start-choice-modal";
  modal.className = "hours-modal-backdrop";
  modal.innerHTML = `<div class="hours-modal stop-modal" role="dialog" aria-modal="true">
    <button class="hours-modal-close" type="button" onclick="closeStartChoice()">×
    </button>
    <div class="hours-modal-kicker">NOVA SESSÃO
    </div>
    <h3>Como deseja jogar?
    </h3>
    <p>Escolha se esta será sua primeira jornada ou uma nova jogatina. A conclusão anterior será preservada ao rejogar.
    </p>
    <button class="hours-choice" type="button" onclick="beginGameSession('Em andamento')">
    <span class="hours-choice-icon">▶
    </span>
    <span>
    <b>Primeira vez jogando
    </b>
    <small>Conta o tempo até zerar a campanha.
    </small>
    </span>
    </button>
    <button class="hours-choice" type="button" onclick="beginGameSession('Rejogando')">
    <span class="hours-choice-icon">↻
    </span>
    <span>
    <b>Vou rejogar
    </b>
    <small>Registra o tempo separadamente da primeira conclusão.
    </small>
    </span>
    </button>
    </div>`;
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeStartChoice();
  });
  document.body.appendChild(modal);
}
function closeStartChoice() {
  document.getElementById("start-choice-modal")?.remove();
}
function beginGameSession(nextStatus) {
  const g = games[selected];
  if (!g) return;
  if (nextStatus === "Rejogando") {
    g.status = "Rejogando";
    g.replaySession = true;
    g.replayPlayed = "0h";
    g.replayStartDate = localISODate();
  } else {
    g.status = "Em andamento";
    g.replaySession = false;
    g.firstPlayActive = true;
    g.played = g.played || "0h";
    if (!g.startDate) g.startDate = localISODate();
    delete g.pauseDate;
  }
  closeStartChoice();
  save();
  renderStats();
  renderList();
  renderDetail();
}
function resetStartedGame(index) {
  const g = games[index];
  if (!g || status(g) !== "Em andamento") return;
  if (
    !confirm(
      `Tem certeza de que deseja voltar "${g.title}" para "Não iniciado"?\n\nTodo o progresso registrado será apagado: horas, datas de início e conclusão e porcentagem de progresso.`,
    )
  )
    return;
  g.status = "Não iniciado";
  g.played = "0h";
  g.extraPlayed = "0h";
  g.progress = 0;
  delete g.startDate;
  delete g.completionDate;
  delete g.daysToComplete;
  delete g._beforeFinishedStatus;
  delete g._beforeFinishedProgress;
  selected = index;
  save();
  renderStats();
  renderList();
  if (document.getElementById("detail-view").classList.contains("active"))
    renderDetail();
}
function stopPlaying() {
  const g = games[selected];
  if (!g || status(g) !== "Em andamento") return;
  const modal = document.createElement("div");
  modal.id = "stop-playing-modal";
  modal.className = "hours-modal-backdrop";
  modal.innerHTML = `<div class="hours-modal stop-modal" role="dialog" aria-modal="true" aria-labelledby="stop-modal-title">
  
    <button class="hours-modal-close" type="button" aria-label="Fechar" onclick="closeStopModal()">×
    </button>
  
    <div class="hours-modal-kicker">STATUS DA JORNADA
    </div>
    <h3 id="stop-modal-title">Parar de jogar
    </h3>
  
    <p>Escolha como deseja deixar este jogo. Seus registros atuais serão preservados.
    </p>
  
    <button class="hours-choice" type="button" onclick="setStoppedStatus('Desistiu')">
    <span class="hours-choice-icon">×
    </span>
    <span>
    <b>Desistir de jogar
    </b>
    <small>Encerra sua jornada neste jogo. Os dados deixam de avançar.
    </small>
    </span>
    </button>
  
    <button class="hours-choice" type="button" onclick="setStoppedStatus('Pausado')">
    <span class="hours-choice-icon">Ⅱ
    </span>
    <span>
    <b>Pausar gameplay
    </b>
    <small>Interrompe temporariamente. Você poderá retornar depois.
    </small>
    </span>
    </button>
 
    </div>`;
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeStopModal();
  });
  document.body.appendChild(modal);
}
function closeStopModal() {
  const modal = document.getElementById("stop-playing-modal");
  if (modal) modal.remove();
}
function setStoppedStatus(nextStatus) {
  const g = games[selected];
  if (!g || status(g) !== "Em andamento") return;
  if (
    !confirm(
      nextStatus === "Desistiu"
        ? `Confirma que desistiu de jogar ${g.title}? Seus registros serão preservados, mas a contagem de dias será interrompida.`
        : `Confirma que deseja pausar ${g.title}? Seus registros serão preservados e a contagem de dias ficará pausada.`,
    )
  )
    return;
  g.status = nextStatus;
  g.pauseDate = localISODate();
  save();
  closeStopModal();
  renderStats();
  renderList();
  renderDetail();
}
function resumeGame() {
  const g = games[selected];
  if (!g || !["Desistiu", "Pausado"].includes(status(g))) return;
  if (!confirm(`Deseja retornar a ${g.title} e continuar de onde parou?`))
    return;
  const today = localISODate();
  if (g.pauseDate)
    g.pausedDays =
      (Number(g.pausedDays) || 0) + dateDifference(g.pauseDate, today);
  g.status = "Em andamento";
  delete g.pauseDate;
  if (!g.startDate) g.startDate = today;
  save();
  renderStats();
  renderList();
  renderDetail();
}
function openStartDatePicker() {
  const picker = document.getElementById("start-date-picker");
  if (!picker) return;
  if (typeof picker.showPicker === "function") picker.showPicker();
  else picker.click();
}
function openCompletionDatePicker() {
  const picker = document.getElementById("completion-date-picker");
  if (!picker) return;
  if (typeof picker.showPicker === "function") picker.showPicker();
  else picker.click();
}
function updateCompletionDate(value) {
  if (!value) return;
  const g = games[selected];
  if (!g) return;
  g.completionDate = value;
  if (Array.isArray(g.completionHistory) && g.completionHistory.length)
    g.completionHistory[0].date = value;
  if (g.startDate) g.daysToComplete = activeDays(g, value);
  save();
  renderStats();
  renderList();
  renderDetail();
}
function openHistoryDatePicker(index) {
  const picker = document.getElementById(`history-date-${index}`);
  if (!picker) return;
  if (typeof picker.showPicker === "function") picker.showPicker();
  else picker.click();
}
function updateHistoryDate(index, value) {
  if (!value) return;
  const g = games[selected];
  if (!g || !Array.isArray(g.completionHistory) || !g.completionHistory[index])
    return;
  g.completionHistory[index].date = value;
  if (index === 0) {
    g.completionDate = value;
    if (g.startDate) g.daysToComplete = activeDays(g, value);
  }
  save();
  renderStats();
  renderList();
  renderDetail();
}
function updateStartDate(value) {
  if (!value) return;
  const g = games[selected];
  g.startDate = value;
  if (g.completionDate)
    g.daysToComplete = daysBetween(g.startDate, g.completionDate);
  save();
  renderStats();
  renderList();
  renderDetail();
}
function daysBetween(start, end) {
  if (!start) return "";
  const finalDate = end || localISODate();
  const [ay, am, ad] = start.split("-").map(Number),
    [by, bm, bd] = finalDate.split("-").map(Number);
  const a = Date.UTC(ay, am - 1, ad),
    b = Date.UTC(by, bm - 1, bd);
  return Math.max(0, Math.floor((b - a) / 86400000) + 1);
}
function dateDifference(start, end) {
  if (!start || !end) return 0;
  const [ay, am, ad] = start.split("-").map(Number),
    [by, bm, bd] = end.split("-").map(Number);
  return Math.max(
    0,
    Math.floor(
      (Date.UTC(by, bm - 1, bd) - Date.UTC(ay, am - 1, ad)) / 86400000,
    ),
  );
}
function activeDays(g, endDate) {
  if (!g.startDate) return "";
  const end = endDate || localISODate();
  return Math.max(
    0,
    daysBetween(g.startDate, end) - (Number(g.pausedDays) || 0),
  );
}
function detailActionButtons(st, history) {
  const actions = [];

  if (st === "Não iniciado") {
    actions.push(
      '<button class="action alt" onclick="startGame()">▶ Iniciar jogo</button>',
    );
  }
  if (st === "Zerado") {
    actions.push(
      '<button class="action alt" onclick="startGame()">↻ Rejogar</button>',
    );
  }
  if (st === "Fazendo extras") {
    actions.push(
      '<button class="action alt" onclick="addExtraTime()">＋ Editar tempo de extras</button>',
    );
    actions.push(
      '<button class="action alt" onclick="completeExtras()">✓ Concluir extras</button>',
    );
  }
  if (st === "Rejogando") {
    actions.push(
      '<button class="action alt" onclick="editReplayTime()">↻ Editar tempo desta rejogatina</button>',
    );
  }
  if (st === "Fazendo extras" || st === "Rejogando") {
    actions.push(
      '<button class="action alt return-first-play" onclick="returnToFirstPlay()">↶ Voltar para primeira jogatina</button>',
    );
  }
  if (st === "Pausado" || st === "Desistiu") {
    actions.push(
      '<button class="action alt" onclick="resumeGame()">↻ Retornar ao jogo</button>',
    );
  }
  if (st !== "Zerado" && st !== "Fazendo extras") {
    actions.push(
      '<button class="action alt" onclick="finish()">✓ Marcar como zerado</button>',
    );
  } else if (st === "Zerado" && history.length <= 1) {
    actions.push(
      '<button class="action alt revert-completion" onclick="undoCompletion()">↶ Marcar como não zerado</button>',
    );
  }
  if (st !== "Fazendo extras" && st !== "Zerado" && st !== "Rejogando") {
    actions.push(
      '<button class="action alt" onclick="resetGame()">↺ Reiniciar registro</button>',
    );
  }
  if (st === "Em andamento") {
    actions.push(
      '<button class="action alt stop-playing-action" onclick="stopPlaying()"><svg class="stop-square-icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="5" width="14" height="14" rx="1.5"/></svg> Parar de jogar</button>',
    );
  }

  return actions.join("");
}
function renderDetailLegacy() {
  let g = games[selected],
    st = status(g),
    played = hours(g.played),
    campaign = hours(g.campaign),
    history = Array.isArray(g.completionHistory) ? g.completionHistory : [],
    firstClearDone =
      history.length > 0 &&
      !g.firstPlayActive &&
      ["Zerado", "Fazendo extras", "Rejogando"].includes(st),
    pct = campaign ? Math.min(100, Math.round((played / campaign) * 100)) : 0,
    overEstimate = campaign > 0 && played > campaign,
    yellowWidth = overEstimate
      ? Math.max(0, Math.min(100, (campaign / played) * 100))
      : 100,
    redWidth = overEstimate ? 100 - yellowWidth : 0,
    barYellow = overEstimate ? yellowWidth : firstClearDone ? 100 : pct,
    barRed = firstClearDone ? 0 : redWidth,
    extraInstance = st === "Fazendo extras" ? Math.max(1, history.length) : 0,
    instanceExtra = hours(
      (g.extraByCompletion || {})[String(extraInstance)] || "0h",
    ),
    allExtra = Object.values(g.extraByCompletion || {}).reduce(
      (sum, v) => sum + hours(v),
      0,
    );
  document.getElementById("detail").innerHTML = `
<div class="game-detail-hero">
    <div class="cover-frame" id="cover-frame">
    <div class="cover-fallback" id="cover-fallback">${g.title}
    </div>
    <img id="game-cover" alt="Capa de ${g.title}" style="display:none" loading="lazy">
    </div>
    <div class="game-heading">
    <div class="detailtop">
    <div>
    <h2>${escapeHtml(g.title)}
    </h2>
    <div class="genre">${escapeHtml(g.genre)}
    </div>
    </div>
    <span class="pill ${st === "Em andamento" ? "playing" : ""}">${st}
    </span>
    </div>
    <div class="cover-caption">Biblioteca pessoal · Meu espaço
    </div>
    </div>
    </div>
<div class="actions">${detailActionButtons(st, history)}
    </div>
<div class="grid">
    <div class="info">
    <label>Metacritic
    </label>
    <strong>${g.metacritic || "Não informado"}
    </strong>
    </div>
    <div class="info">
    <label>Tempo de campanha estimada
    </label>
    <strong>${g.campaign}
    </strong>
    </div>
    <div class="info">
    <label>Com extras
    </label>
    <strong>${g.extras}
    </strong>
    </div>
    <div class="info">
    <label>Tempo da 1ª conclusão
    </label>
    <strong>${g.played}
    </strong>
    </div>
    <div class="info">
    <label>Tempo da rejogatina atual
    </label>
    <strong>${g.replayPlayed || "0h"}
    </strong>
    </div>
    <div class="info">
    <label>Extras da ${Math.max(1, history.length)}ª conclusão
    </label>
    <strong>${st === "Fazendo extras" ? format(instanceExtra) : "—"}
    </strong>
    </div>
    <div class="info">
    <label>Total geral registrado
    </label>
    <strong>${format(hours(g.played) + allExtra + hours(g.replayPlayed || "0h"))}
    </strong>
    </div>
    <div class="info">
    <label>Gênero
    </label>
    <strong style="font-size:11px">${g.genre}
    </strong>
    </div>${
      firstClearDone
        ? ""
        : `<div class="info">
  <label>Progresso estimado
  </label>
  <strong>${pct}%
  </strong>
  </div>`
    }
    </div>
<div class="section">Datas da jornada
    </div>
<div class="date-grid">
 
    <div class="date-field start-date-field">
    <div class="date-field-label">Início
    </div>
    <div class="date-field-value-row">
    <strong class="date-value">${g.startDate ? formatDate(g.startDate) : "—"}
    </strong>
    <button class="calendar-edit" type="button" title="Editar data de início" aria-label="Editar data de início" onclick="openStartDatePicker()">
    <svg viewBox="0 0 24 24" aria-hidden="true">
    <rect x="3.5" y="5" width="17" height="15" rx="1.5">
    </rect>
    <path d="M7.5 3.5v3M16.5 3.5v3M3.5 9h17">
    </path>
    </svg>
    </button>
    <input id="start-date-picker" class="start-date-picker" type="date" value="${g.startDate || ""}" aria-label="Nova data de início" onchange="updateStartDate(this.value)">
    </div>
    </div>
 
    <div class="date-field completion-date-field">
    <div class="date-field-label">Conclusão
    </div>
    <div class="date-field-value-row">
    <strong class="date-value">${g.completionDate ? formatDate(g.completionDate) : "—"}
    </strong>${
      g.completionDate
        ? `<button class="calendar-edit" type="button" title="Editar data de conclusão" aria-label="Editar data de conclusão" onclick="openCompletionDatePicker()">
   <svg viewBox="0 0 24 24" aria-hidden="true">
   <rect x="3.5" y="5" width="17" height="15" rx="1.5">
   </rect>
   <path d="M7.5 3.5v3M16.5 3.5v3M3.5 9h17">
   </path>
   </svg>
   </button>
   <input id="completion-date-picker" class="start-date-picker" type="date" value="${g.completionDate || ""}" aria-label="Nova data de conclusão" onchange="updateCompletionDate(this.value)"/>`
        : ""
    }
    </div>
    </div>
 
    <div class="date-field">
    <span>Total de dias jogados
    </span>
    <strong class="date-value">${g.startDate ? activeDays(g, g.completionDate || (st === "Pausado" || st === "Desistiu" ? g.pauseDate : "")) : "—"} 
    <small>dias
    </small>
    </strong>
    </div>
</div>
<div class="section">Tempo total até zerar
    </div>${
      firstClearDone
        ? `<div class="note">A campanha já foi concluída. A estimativa fica apenas como referência da primeira conclusão.
  </div>
  <div class="progress">
  <div class="pmeta">
  <span>1ª conclusão: ${g.played}
  </span>
  <span>${campaign > 0 ? (played <= campaign ? `Zerou ${format(campaign - played)} mais rápido que a estimativa` : `Zerou ${format(played - campaign)} mais demorado que a estimativa`) : "Estimativa indisponível"}
  </span>
  </div>
  <div class="bar completed-campaign-bar">
  <span class="within-estimate" style="width:100%">
  </span>${
    campaign > 0
      ? `<i class="estimate-marker" style="left:${Math.max(0, Math.min(100, (campaign / Math.max(played, campaign)) * 100))}%">
  </i>`
      : ""
  }
  </div>
  </div>`
        : `<div class="progress">
  <div class="pmeta">
  <span>${g.played} registrados
  </span>
  <span>${pct}% da estimativa
  </span>
  </div>
  <div class="bar">
  <span class="within-estimate" style="width:${barYellow}%">
  </span>${
    barRed > 0
      ? `<span class="overrun" style="width:${barRed}%">
  </span>`
      : ""
  }
  </div>
  </div>`
    }
    <div class="section">Jogatinas registradas
    </div>${
      history.length
        ? `<div class="playthrough-list">${history
            .map((r, i) => {
              const n = Number(r.number) || i + 1,
                isFirst = i === 0,
                extra = hours((g.extraByCompletion || {})[String(n)] || "0h"),
                extraEstimate = Math.max(1, hours(g.extras) - campaign),
                extraPct = Math.min(100, (extra / extraEstimate) * 100),
                diff = hours(r.played) - hours(history[0].played);
              return `<details class="playthrough-card" ${i === 0 ? "open" : ""}>
              <summary>
              <span class="playthrough-title">${isFirst ? "1ª jogatina" : "Rejogada " + n}
              </span>
              <span class="playthrough-summary-time">${r.played || "—"}
              </span>
              <span class="playthrough-chevron">⌄
              </span>
              </summary>
              <div class="playthrough-content">
              <div class="playthrough-stats">
              <div>
              <small>Tempo jogado
              </small>
              <strong>${r.played || "—"}
              </strong>
              </div>
              <div>
              <small>Início
              </small>
              <strong>${r.startDate ? formatDate(r.startDate) : isFirst && g.startDate ? formatDate(g.startDate) : "—"}
              </strong>
              </div>
              <div>
              <small>Conclusão
              </small>
              <strong>${r.date ? formatDate(r.date) : "—"}
              </strong>
              </div>${
                !isFirst
                  ? `<div>
              <small>Comparação com a 1ª
              </small>
              <strong>${format(Math.abs(diff))} ${diff > 0 ? "mais demorada" : diff < 0 ? "mais rápida" : "mesmo tempo"}
              </strong>
              </div>`
                  : ""
              }
              </div>${
                isFirst
                  ? `<div class="playthrough-extra">
              <div class="pmeta">
              <span>Tempo de extras: ${format(extra)}
              </span>
              <span>${extraPct.toFixed(0)}% da estimativa adicional
              </span>
              </div>
              <div class="bar extras-progress-bar">
              <span class="within-estimate" style="width:${extraPct}%">
              </span>
              </div>
              <small>Estimativa de extras: ${extraEstimate > 1 ? format(extraEstimate) : "Não informada"}
              </small>
              </div>`
                  : `<div class="playthrough-note">Extras não são contabilizados nas rejogatinas.
              </div>`
              }${
                i > 0
                  ? `<button class="history-delete playthrough-delete" title="Excluir esta rejogada" aria-label="Excluir ${n}ª rejogada" onclick="event.preventDefault();deleteReplay(${i})">
              <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 7h16M9 7V4h6v3m3 0-.8 13H6.8L6 7m4 3v7m4-7v7"/>
              </svg> Excluir rejogada
              </button>`
                  : ""
              }
              </div>
              </details>`;
            })
            .join("")}
        </div>`
        : `<div class="note">Ainda não há jogatinas concluídas.
        </div>`
    }
<div class="section">The Game Awards
    </div>
    <div class="award">
    <b>${g.awards}
    </b>
    </div>${
      g.lookupStatus
        ? `<div class="research-status">${escapeHtml(g.lookupStatus)}
  </div>`
        : ""
    }${
      g.webSearchUrl
        ? `<div class="research-links">
  <a href="${g.webSearchUrl}" target="_blank" rel="noopener">Pesquisar informações na web ↗
  </a>
  <a href="${g.imagesSearchUrl}" target="_blank" rel="noopener">Buscar capas e imagens ↗
  </a>
  <a href="${g.chatgptResearchUrl}" target="_blank" rel="noopener">Pesquisar com ChatGPT ↗
  </a>
  </div>`
        : ""
    }`;
  loadCover(g);
}
function setFilter(f, el) {
  filterMode = f;
  document
    .querySelectorAll(".filter")
    .forEach((b) => b.classList.remove("active"));
  el.classList.add("active");
  renderList();
}
function deleteGame(index) {
  const g = games[index];
  if (!g) return;
  if (
    !confirm(
      `Excluir "${g.title}" da sua biblioteca? Esta ação não pode ser desfeita.`,
    )
  )
    return;
  games.splice(index, 1);
  games.forEach((item, i) => (item.order = String(i + 1).padStart(3, "0")));
  if (selected === index)
    selected = Math.max(0, Math.min(index, games.length - 1));
  else if (selected > index) selected--;
  save();
  renderStats();
  renderList();
  if (!games.length) {
    document.getElementById("detail-view").classList.remove("active");
    document.getElementById("library-view").style.display = "block";
  }
}
async function addGameLegacy(presetTitle, sourceUrl = "", trailerUrl = "") {
  const rawTitle = presetTitle || prompt("Nome do novo jogo:");
  if (!rawTitle || !rawTitle.trim()) return;
  const title = rawTitle.trim();
  if (games.some((g) => g.title.toLowerCase() === title.toLowerCase())) {
    alert("Esse jogo já está na sua biblioteca.");
    return;
  }
  const game = {
    title,
    genre: "Buscando informações…",
    campaign: "A confirmar",
    extras: "A confirmar",
    metacritic: "A confirmar",
    gameAwards: [],
    sourceUrl: String(sourceUrl || "").trim(),
    trailerUrl: String(trailerUrl || "").trim(),
    coverImageUrl: null,
    cinematicImageUrl: null,
    imageSource: null,
    imageAlt: `Cena de ${title}`,
    played: "0h",
    extraPlayed: "0h",
    replayPlayed: "0h",
    extraByCompletion: {},
    extraCompletedByCompletion: {},
    completionHistory: [],
    status: "Não iniciado",
    progress: 0,
    order: String(games.length + 1).padStart(3, "0"),
    lookupStatus: "Pesquisando fontes públicas…",
  };
  games.push(game);
  selected = games.length - 1;
  save();
  renderStats();
  renderList();
  const norm = (v) =>
    String(v || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "");
  let foundAny = false,
    steamFound = false,
    sourceNames = [];
  try {
    const appIdFromUrl = Number(
      game.sourceUrl.match(/store\.steampowered\.com\/app\/(\d+)/i)?.[1] || 0,
    );
    let details = appIdFromUrl
      ? await gtSteamApi("details", { id: appIdFromUrl })
      : null;
    if (!details) {
      const searchData = await gtSteamApi("search", { term: title }),
        items = Array.isArray(searchData?.items) ? searchData.items : [],
        match = items.find((x) => norm(x.name) === norm(title)) || items[0];
      if (match?.id) details = await gtSteamApi("details", { id: match.id });
    }
    if (details) {
      game.title = details.name || title;
      game.steamAppId =
        Number(details.steam_appid || appIdFromUrl || 0) ||
        appIdFromUrl ||
        undefined;
      const genres = Array.isArray(details.genres)
        ? details.genres.map((x) => x.description).filter(Boolean)
        : [];
      if (genres.length) game.genre = genres.slice(0, 3).join(" · ");
      if (details.release_date?.date)
        game.releaseDate = details.release_date.date;
      if (Array.isArray(details.developers) && details.developers.length)
        game.developer = details.developers.join(", ");
      if (Array.isArray(details.publishers) && details.publishers.length)
        game.publisher = details.publishers.join(", ");
      if (details.header_image) game.headerImage = details.header_image;
      if (details.short_description)
        game.description = details.short_description
          .replace(/<[^>]*>/g, " ")
          .trim();
      game.sourceUrl =
        game.sourceUrl ||
        `https://store.steampowered.com/app/${game.steamAppId}/`;
      game.steamTrailerUrl =
        details.movies?.[0]?.webm?.max ||
        details.movies?.[0]?.webm?.["480"] ||
        details.movies?.[0]?.mp4?.max ||
        "";
      foundAny = true;
      steamFound = true;
      sourceNames.push("Steam");
    }
  } catch (e) {}
  try {
    const critic = await gtMetacriticLookup(game.title || title);
    if (critic?.found && Number.isFinite(Number(critic.score))) {
      game.metacritic = `${critic.score}/100 (Metacritic · PC)`;
      game.metacriticPlatform = "PC";
      game.metacriticUrl = critic.url;
      foundAny = true;
      sourceNames.push("Metacritic PC");
    } else if (critic?.url) game.metacriticUrl = critic.url;
  } catch (e) {}
  try {
    const wikiSearch = await fetch(
      "https://en.wikipedia.org/w/api.php?action=opensearch&search=" +
        encodeURIComponent(game.title || title) +
        "&limit=5&namespace=0&format=json&origin=*",
    );
    if (wikiSearch.ok) {
      const wd = await wikiSearch.json(),
        titles = Array.isArray(wd[1]) ? wd[1] : [];
      const wikiTitle =
        titles.find((x) => norm(x) === norm(game.title || title)) || titles[0];
      if (wikiTitle) {
        const summaryResponse = await fetch(
          "https://en.wikipedia.org/api/rest_v1/page/summary/" +
            encodeURIComponent(wikiTitle),
        );
        if (summaryResponse.ok) {
          const summary = await summaryResponse.json();
          if (summary.extract) {
            game.description = game.description || summary.extract;
            game.wikipediaTitle = wikiTitle;
            if (summary.thumbnail?.source)
              game.coverUrl = summary.thumbnail.source;
            foundAny = true;
            sourceNames.push("Wikipedia");
          }
        }
      }
    }
  } catch (e) {}
  try {
    const wdUrl =
      "https://www.wikidata.org/w/api.php?action=wbsearchentities&search=" +
      encodeURIComponent(game.title || title) +
      "&language=pt&uselang=pt&format=json&origin=*";
    const wdResponse = await fetch(wdUrl);
    if (wdResponse.ok) {
      const wdData = await wdResponse.json(),
        entity =
          (wdData.search || []).find(
            (x) => norm(x.label) === norm(game.title || title),
          ) || (wdData.search || [])[0];
      if (entity) {
        game.wikidataId = entity.id;
        if (entity.description && !game.description)
          game.description = entity.description;
        game.wikidataUrl = entity.url;
        foundAny = true;
        sourceNames.push("Wikidata");
      }
    }
  } catch (e) {}
  game.webSearchUrl =
    "https://www.google.com/search?q=" +
    encodeURIComponent(
      '"' +
        (game.title || title) +
        '" videogame genre story campaign length Metacritic awards',
    );
  game.imagesSearchUrl =
    "https://www.google.com/search?tbm=isch&q=" +
    encodeURIComponent((game.title || title) + " video game cover art");
  game.chatgptResearchUrl =
    "https://chatgpt.com/?q=" +
    encodeURIComponent(
      "Pesquise este jogo e traga fontes confiáveis: " +
        (game.title || title) +
        ". Informe gênero, descrição, duração da campanha principal e com extras, nota Metacritic, prêmios/indicações e uma imagem oficial da capa. Diferencie dados confirmados de estimativas.",
    );
  game.lookupStatus = steamFound
    ? "Dados consultados na Steam Store; nota quando disponível prioriza PC."
    : foundAny
      ? "Descrição consultada em " +
        [...new Set(sourceNames)].join(" e ") +
        ". Para ficha Steam completa, execute node server.js."
      : "Consulta automática indisponível; execute node server.js para buscar a ficha da Steam.";
  const seededGame = normalizeGameRecord(game);
  game.gameAwards = seededGame.gameAwards;
  game.gameAwardsSeedVersion = seededGame.gameAwardsSeedVersion;
  if (game.genre === "Buscando informações…") game.genre = "A confirmar";
  save();
  renderStats();
  renderList();
  if (
    selected === games.indexOf(game) &&
    document.getElementById("detail-view").classList.contains("active")
  )
    renderDetail();
  if (!steamFound)
    alert(
      "O jogo foi adicionado com os dados disponíveis. Para consultar Steam, nota de PC e trailers, abra a pasta do projeto no terminal, execute node server.js e acesse http://127.0.0.1:3000. No site publicado, a rota da Vercel faz essa consulta.",
    );
}
function changeOrder() {
  const fromRaw = prompt(
    "Qual é o número atual do jogo que deseja mover? (ex.: 3)",
  );
  if (fromRaw === null) return;
  const from = Number(fromRaw);
  if (!Number.isInteger(from) || from < 1 || from > games.length) {
    alert("Número atual inválido.");
    return;
  }
  const toRaw = prompt(
    "Para qual posição deseja mover? (1 a " + games.length + ")",
  );
  if (toRaw === null) return;
  const to = Number(toRaw);
  if (!Number.isInteger(to) || to < 1 || to > games.length) {
    alert("Nova posição inválida.");
    return;
  }
  const [moved] = games.splice(from - 1, 1);
  games.splice(to - 1, 0, moved);
  games.forEach((g, i) => (g.order = String(i + 1).padStart(3, "0")));
  selected = games.indexOf(moved);
  save();
  renderStats();
  renderList();
  alert(
    moved.title + " agora está na posição " + String(to).padStart(3, "0") + ".",
  );
}
function setProgress(value) {
  games[selected].progress = value;
  if (value > 0) {
    if (!games[selected].startDate) games[selected].startDate = localISODate();
    if (status(games[selected]) === "Não iniciado")
      games[selected].status = "Em andamento";
  }
  if (value === 0 && status(games[selected]) !== "Zerado")
    games[selected].status =
      hours(games[selected].played) > 0 ? "Em andamento" : "Não iniciado";
  save();
  renderList();
  renderDetail();
}
function undoCompletion() {
  const g = games[selected];
  if (!g || status(g) !== "Zerado") return;
  if (
    !confirm(
      `Desfazer a conclusão mais recente de "${g.title}"? O tempo registrado será mantido para continuar jogando.`,
    )
  )
    return;
  if (Array.isArray(g.completionHistory) && g.completionHistory.length) {
    g.completionHistory.pop();
    if (g.completionHistory.length) {
      const first = g.completionHistory[0];
      g.played = first.played || "0h";
      g.completionDate = first.date || "";
      g.daysToComplete = first.days || null;
    } else {
      g.played = g.played || "0h";
      delete g.completionDate;
      delete g.daysToComplete;
    }
  }
  g.status = "Em andamento";
  g.progress = 75;
  g.firstPlayActive = true;
  g.replaySession = false;
  save();
  renderStats();
  renderList();
  renderDetail();
}
function finish() {
  const g = games[selected];
  if (!g) return;
  const replay = status(g) === "Rejogando";
  const currentTime = replay ? g.replayPlayed || "0h" : g.played || "0h";
  if (
    !confirm(
      `Registrar ${replay ? "mais uma conclusão" : "a primeira conclusão"} de ${g.title} com ${currentTime} jogados?`,
    )
  )
    return;
  if (!Array.isArray(g.completionHistory)) g.completionHistory = [];
  const nextNumber = replay ? g.completionHistory.length + 1 : 1;
  const record = {
    number: nextNumber,
    played: currentTime,
    startDate: replay
      ? g.replayStartDate || localISODate()
      : g.startDate || localISODate(),
    date: localISODate(),
    days: replay ? null : g.startDate ? activeDays(g, localISODate()) : null,
  };
  g._pendingCompletionNumber = nextNumber;
  g._pendingCompletionRecord = record;
  if (!replay) {
    g.played = currentTime;
  }
  const modal = document.createElement("div");
  modal.id = "completion-choice-modal";
  modal.className = "hours-modal-backdrop";
  const extraChoice =
    !replay && nextNumber === 1
      ? `<button class="hours-choice" type="button" onclick="chooseAfterCompletion('Fazendo extras')">
        <span class="hours-choice-icon">＋
        </span>
        <span>
        <b>Continuar jogando
        </b>
        <small>Fazer extras e explorar depois da primeira conclusão.
        </small>
        </span>
        </button>`
      : "";
  modal.innerHTML = `<div class="hours-modal stop-modal" role="dialog" aria-modal="true">
    <div class="hours-modal-kicker">CAMPANHA CONCLUÍDA · ${nextNumber}ª VEZ
    </div>
    <h3>O que deseja fazer agora?
    </h3>
    <p>${nextNumber === 1 ? "O tempo da primeira conclusão ficará salvo como referência." : "Esta rejogada será registrada separadamente, sem alterar a primeira conclusão."}
    </p>
    <button class="hours-choice" type="button" onclick="chooseAfterCompletion('Zerado')">
    <span class="hours-choice-icon">✓
    </span>
    <span>
    <b>Finalizar por aqui
    </b>
    <small>Marcar como zerado pela ${nextNumber}ª vez.
    </small>
    </span>
    </button>${extraChoice}
    </div>`;
  document.body.appendChild(modal);
  save();
}
function chooseAfterCompletion(nextStatus) {
  const g = games[selected];
  if (!g) return;
  const record = g._pendingCompletionRecord;
  const n = Number(g._pendingCompletionNumber) || 1;
  if (record) {
    if (!Array.isArray(g.completionHistory)) g.completionHistory = [];
    if (n === 1 || g.firstPlayActive)
      g.completionHistory = [{ ...record, number: 1 }];
    else g.completionHistory.push({ ...record, number: n });
  }
  if (n === 1 && record) {
    g.played = record.played;
    g.completionDate = record.date;
    g.daysToComplete = record.days;
  }
  g.status = n > 1 && nextStatus === "Fazendo extras" ? "Zerado" : nextStatus;
  g.progress = 100;
  g.firstPlayActive = false;
  if (nextStatus === "Fazendo extras") {
    if (!g.extraByCompletion) g.extraByCompletion = {};
    g.extraByCompletion[String(n)] = g.extraByCompletion[String(n)] || "0h";
    g.extraPlayed = g.extraByCompletion[String(n)];
  }
  delete g.replaySession;
  delete g._pendingCompletionNumber;
  delete g._pendingCompletionRecord;
  document.getElementById("completion-choice-modal")?.remove();
  save();
  renderStats();
  renderList();
  renderDetail();
}
function deleteReplay(index) {
  const g = games[selected];
  if (
    !g ||
    !Array.isArray(g.completionHistory) ||
    index <= 0 ||
    index >= g.completionHistory.length
  )
    return;
  const item = g.completionHistory[index];
  if (
    !confirm(
      `Excluir somente a ${index + 1}ª conclusão de "${g.title}"? O tempo e os extras vinculados a essa rejogada também serão removidos.`,
    )
  )
    return;
  const oldExtras = g.extraByCompletion || {};
  const kept = g.completionHistory.filter((_, i) => i !== index);
  const remapped = {};
  kept.forEach((record, i) => {
    const oldNumber = Number(record.number) || i + 1;
    record.number = i + 1;
    if (oldExtras[String(oldNumber)] !== undefined)
      remapped[String(i + 1)] = oldExtras[String(oldNumber)];
  });
  g.completionHistory = kept;
  g.extraByCompletion = remapped;
  if (status(g) === "Fazendo extras") {
    g.status = "Zerado";
    g.extraPlayed = "0h";
  }
  g.replayPlayed = "0h";
  delete g.replaySession;
  delete g._pendingCompletionNumber;
  delete g._pendingCompletionRecord;
  save();
  renderStats();
  renderList();
  renderDetail();
}
function returnToFirstPlay() {
  const g = games[selected];
  if (!g) return;
  if (
    !confirm(
      "Voltar para a primeira jogatina? Os dados das rejogatinas serão removidos, mas o tempo e o registro da primeira conclusão serão preservados para consulta e edição posterior.",
    )
  )
    return;
  const first =
    (g.completionHistory || []).find((r) => Number(r.number) === 1) ||
    (g.completionHistory || [])[0] ||
    null;
  const firstExtra = (g.extraByCompletion || {})["1"] || "0h";
  const firstExtraCompleted = (g.extraCompletedByCompletion || {})["1"];
  g.status = "Em andamento";
  g.progress = 0;
  if (first && first.played != null) g.played = first.played;
  else if (g.firstCompletionPlayed != null) g.played = g.firstCompletionPlayed;
  g.extraPlayed = firstExtra;
  g.replayPlayed = "0h";
  delete g.replayStartDate;
  g.extraByCompletion = firstExtra !== "0h" ? { 1: firstExtra } : {};
  g.extraCompletedByCompletion = firstExtraCompleted
    ? { 1: firstExtraCompleted }
    : {};
  g.completionHistory = first ? [{ ...first, number: 1 }] : [];
  g.firstPlayActive = true;
  g.replaySession = false;
  g.pausedDays = 0;
  if (first && first.startDate) g.startDate = first.startDate;
  else if (!g.startDate) g.startDate = localISODate();
  delete g.completionDate;
  delete g.daysToComplete;
  delete g.pauseDate;
  delete g._pendingCompletionNumber;
  delete g._pendingCompletionRecord;
  delete g._editingExtraInstance;
  save();
  renderStats();
  renderList();
  renderDetail();
}
function completeExtras() {
  const g = games[selected];
  if (!g || status(g) !== "Fazendo extras") return;
  const instance = Math.max(1, (g.completionHistory || []).length);
  if (
    !confirm(
      `Marcar os extras da ${instance}ª conclusão de "${g.title}" como concluídos? Isso não altera o tempo da campanha nem cria outra conclusão.`,
    )
  )
    return;
  if (!g.extraCompletedByCompletion) g.extraCompletedByCompletion = {};
  g.extraCompletedByCompletion[String(instance)] = {
    completed: true,
    date: localISODate(),
    time: g.extraByCompletion?.[String(instance)] || "0h",
  };
  g.status = "Zerado";
  g.progress = 100;
  g.extraPlayed = g.extraByCompletion?.[String(instance)] || "0h";
  save();
  renderStats();
  renderList();
  renderDetail();
}
function addExtraTime() {
  const g = games[selected];
  if (!g || status(g) !== "Fazendo extras") return;
  if (!g.extraByCompletion) g.extraByCompletion = {};
  const instance = Math.max(1, (g.completionHistory || []).length);
  g._editingExtraInstance = instance;
  const current = hours(g.extraByCompletion[String(instance)] || "0h"),
    h = Math.floor(current),
    m = Math.round((current - h) * 60);
  const modal = document.createElement("div");
  modal.id = "extra-time-modal";
  modal.className = "hours-modal-backdrop";
  modal.innerHTML = `<div class="hours-modal stop-modal" role="dialog" aria-modal="true">
    <button class="hours-modal-close" type="button" onclick="document.getElementById('extra-time-modal')?.remove()">×
    </button>
    <div class="hours-modal-kicker">TEMPO PÓS-CONCLUSÃO
    </div>
    <h3>Editar extras da ${instance}ª conclusão
    </h3>
    <p>Informe o total de horas adicionais desta jogatina. O registro fica separado dos extras das outras conclusões.
    </p>
    <label style="display:block;text-align:left;color:#bdb5a8;font-size:11px;margin:14px 0 6px">Horas
    </label>
    <input id="extra-hours-input" type="number" min="0" step="1" value="${h}" style="width:100%;padding:12px;background:#17191c;border:1px solid #ffffff2b;color:#eee;border-radius:3px">
    <label style="display:block;text-align:left;color:#bdb5a8;font-size:11px;margin:12px 0 6px">Minutos
    </label>
    <input id="extra-minutes-input" type="number" min="0" max="59" step="1" value="${m}" style="width:100%;padding:12px;background:#17191c;border:1px solid #ffffff2b;color:#eee;border-radius:3px">
    <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:16px">
    <button class="action alt" onclick="document.getElementById('extra-time-modal')?.remove()">Cancelar
    </button>
    <button class="action" onclick="saveExtraTime()">Salvar tempo
    </button>
    </div>
    </div>`;
  document.body.appendChild(modal);
}
function saveExtraTime() {
  const g = games[selected];
  if (!g || status(g) !== "Fazendo extras") return;
  const h = Math.max(
      0,
      Number(document.getElementById("extra-hours-input")?.value) || 0,
    ),
    m = Math.max(
      0,
      Math.min(
        59,
        Number(document.getElementById("extra-minutes-input")?.value) || 0,
      ),
    ),
    instance =
      Number(g._editingExtraInstance) ||
      Math.max(1, (g.completionHistory || []).length);
  if (!g.extraByCompletion) g.extraByCompletion = {};
  g.extraByCompletion[String(instance)] = format(h + m / 60);
  g.extraPlayed = g.extraByCompletion[String(instance)];
  delete g._editingExtraInstance;
  document.getElementById("extra-time-modal")?.remove();
  save();
  renderStats();
  renderList();
  renderDetail();
}
function editReplayTime() {
  const g = games[selected];
  if (!g || status(g) !== "Rejogando") return;
  const raw = prompt(
    "Informe o tempo total desta rejogatina (ex.: 12,5 ou 12:30).",
    format(hours(g.replayPlayed || "0h")),
  );
  if (raw === null) return;
  const v = raw.trim().toLowerCase().replace(",", ".");
  let mins = null;
  if (/^\d+(?:\.\d+)?$/.test(v)) mins = Math.round(parseFloat(v) * 60);
  else {
    const hm = v.match(/^(\d+)\s*h(?:\s*(\d+)\s*(?:min|m)?)?$/),
      co = v.match(/^(\d+):([0-5]?\d)$/);
    if (hm) mins = +hm[1] * 60 + +(hm[2] || 0);
    else if (co) mins = +co[1] * 60 + +co[2];
  }
  if (mins === null || !Number.isFinite(mins) || mins < 0) {
    alert("Formato inválido.");
    return;
  }
  g.replayPlayed = format(mins / 60);
  save();
  renderStats();
  renderList();
  renderDetail();
}
function resetGame() {
  const existing = document.getElementById("hours-modal");
  if (existing) existing.remove();
  const modal = document.createElement("div");
  modal.id = "hours-modal";
  modal.className = "hours-modal-backdrop";
  modal.innerHTML = `<div class="hours-modal" role="dialog" aria-modal="true" aria-labelledby="hours-modal-title">
  
    <button class="hours-modal-close" type="button" aria-label="Fechar" onclick="closeHoursModal()">×
    </button>
  
    <div class="hours-modal-kicker">REGISTRO DE TEMPO
    </div>
  
    <h3 id="hours-modal-title">O que deseja fazer?
    </h3>
  
    <p>Escolha como deseja atualizar suas horas totais de jogo.
    </p>
  
    <button class="hours-choice" type="button" onclick="resetHours()">
    <span class="hours-choice-icon">↺
    </span>
    <span>
    <b>Resetar horas
    </b>
    <small>Apagar o total registrado e deixar em 0h
    </small>
    </span>
    </button>
  
    <button class="hours-choice" type="button" onclick="registerHours()">
    <span class="hours-choice-icon">＋
    </span>
    <span>
    <b>Registrar horas
    </b>
    <small>Informar o total atual de horas jogadas
    </small>
    </span>
    </button>
 
    </div>`;
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeHoursModal();
  });
  document.body.appendChild(modal);
}
function closeHoursModal() {
  const modal = document.getElementById("hours-modal");
  if (modal) modal.remove();
}
function resetHours() {
  const current = games[selected];
  current.played = "0h";
  if (status(current) === "Em andamento" || current.firstPlayActive) {
    current.extraPlayed = "0h";
    current.replayPlayed = "0h";
    current.extraByCompletion = {};
    current.replaySession = false;
    current.firstPlayActive = true;
  }
  save();
  closeHoursModal();
  renderStats();
  renderList();
  renderDetail();
}
function registerHours() {
  closeHoursModal();
  const raw = prompt(
    "Digite o TEMPO TOTAL atual que aparece na Steam.\nExemplos: 10,5 (horas), 10.5 (horas), 10h30min ou 10:30.",
  );
  if (raw === null) return;
  const value = raw.trim().toLowerCase().replace(",", ".");
  let totalMinutes = null;
  if (/^\d+(?:\.\d+)?$/.test(value)) {
    totalMinutes = Math.round(parseFloat(value) * 60);
  } else {
    const hm = value.match(/^(\d+)\s*h(?:\s*(\d+)\s*(?:min|m)?)?$/);
    const colon = value.match(/^(\d+):([0-5]?\d)$/);
    const mins = value.match(/^(\d+)\s*(?:min|m)$/);
    if (hm)
      totalMinutes = parseInt(hm[1], 10) * 60 + parseInt(hm[2] || "0", 10);
    else if (colon)
      totalMinutes = parseInt(colon[1], 10) * 60 + parseInt(colon[2], 10);
    else if (mins) totalMinutes = parseInt(mins[1], 10);
  }
  if (
    totalMinutes === null ||
    !Number.isFinite(totalMinutes) ||
    totalMinutes < 0
  ) {
    alert("Formato inválido. Use, por exemplo, 10,5 para 10 horas e meia.");
    return;
  }
  const current = games[selected];
  current.played = format(totalMinutes / 60);
  if (status(current) === "Em andamento" || current.firstPlayActive) {
    current.firstPlayActive = true;
    current.extraPlayed = "0h";
    current.extraByCompletion = {};
    current.replaySession = false;
  }
  if (totalMinutes > 0 && status(current) === "Não iniciado") {
    current.status = "Em andamento";
    if (!current.startDate) current.startDate = localISODate();
  }
  if (
    totalMinutes === 0 &&
    status(current) === "Em andamento" &&
    !Number(current.progress)
  ) {
    current.status = "Não iniciado";
  }
  save();
  renderStats();
  renderList();
  renderDetail();
}

// ===== GameTrack: camada de navegação, organização e análise =====
let currentPage = "dashboard";
let libraryLayout = "grid";
let backlogPriority = "todas";
let backlogSort = "prioridade";

function totalHoursForGame(g) {
  const extrasMap = g.extraByCompletion || {};
  const extras = Object.keys(extrasMap).length
    ? Object.values(extrasMap).reduce((sum, v) => sum + hours(v), 0)
    : hours(g.extraPlayed || "0h");
  const replays = (
    Array.isArray(g.completionHistory) ? g.completionHistory : []
  )
    .filter((r) => Number(r.number) > 1)
    .reduce((sum, r) => sum + hours(r.played || "0h"), 0);
  return (
    hours(g.played || "0h") + replays + hours(g.replayPlayed || "0h") + extras
  );
}
function totalHoursAll() {
  return games.reduce((sum, g) => sum + totalHoursForGame(g), 0);
}
function completedCount() {
  return games.filter((g) => status(g) === "Zerado").length;
}
function backlogCount() {
  return games.filter((g) => status(g) === "Não iniciado").length;
}
function startedCount() {
  return games.filter((g) =>
    ["Em andamento", "Rejogando", "Fazendo extras"].includes(status(g)),
  ).length;
}
function priorityOf(g) {
  return ["Alta", "Média", "Baixa"].includes(g.priority) ? g.priority : "Média";
}
function gameImage(g) {
  if (g.coverUrl) return g.coverUrl;
  if (g.headerImage) return g.headerImage;
  const id = g.steamAppId || steamCoverIds[g.title];
  return id
    ? `https://cdn.cloudflare.steamstatic.com/steam/apps/${id}/library_600x900.jpg`
    : "";
}
function initials(title) {
  return String(title || "Jogo")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((x) => x[0])
    .join("")
    .toUpperCase();
}
function statusText(g) {
  const st = status(g);
  return st === "Não iniciado"
    ? "Na fila"
    : st === "Em andamento"
      ? "Em andamento"
      : st === "Zerado"
        ? "Zerado"
        : st === "Pausado"
          ? "Pausado"
          : st === "Desistiu"
            ? "Abandonado"
            : st === "Fazendo extras"
              ? "Fazendo extras"
              : "Rejogando";
}
function statusClass(g) {
  const st = status(g);
  return st === "Zerado"
    ? "done"
    : st === "Em andamento" || st === "Rejogando" || st === "Fazendo extras"
      ? "playing"
      : st === "Pausado"
        ? "paused"
        : st === "Desistiu"
          ? "abandoned"
          : "backlog";
}
function navigateTo(page) {
  currentPage = page;
  document
    .querySelectorAll(".page-view")
    .forEach((el) => el.classList.remove("active"));
  document.getElementById("detail-view").classList.remove("active");
  const section = document.getElementById(page + "-view");
  if (section) section.classList.add("active");
  document
    .querySelectorAll(".nav-item")
    .forEach((btn) =>
      btn.classList.toggle("active", btn.dataset.page === page),
    );
  const meta = {
    dashboard: [
      "SEUS JOGOS, DO SEU JEITO",
      "Início",
      "Escolha o que jogar e acompanhe seu progresso.",
    ],
    library: [
      "SUA COLEÇÃO",
      "Biblioteca",
      "Todos os jogos que fazem parte da sua jornada.",
    ],
    backlog: [
      "PRÓXIMAS AVENTURAS",
      "Minha fila",
      "Organize os jogos que pretende começar.",
    ],
    stats: [
      "SEU HISTÓRICO",
      "Estatísticas",
      "Veja como seu tempo e suas conquistas evoluem.",
    ],
    activity: [
      "SUAS JOGATINAS",
      "Histórico",
      "Revise suas sessões e anotações.",
    ],
    profile: [
      "SUA IDENTIDADE DE JOGO",
      "Perfil gamer",
      "Um retrato da sua coleção e da sua jornada, calculado pelos seus registros.",
    ],
  };
  const m = meta[page] || meta.dashboard;
  document.getElementById("page-kicker").textContent = m[0];
  document.getElementById("page-title").textContent = m[1];
  document.getElementById("page-description").textContent = m[2];
  const search = document.getElementById("search");
  search.value = "";
  search.placeholder =
    page === "library"
      ? "Buscar jogo na biblioteca..."
      : page === "backlog"
        ? "Buscar jogo na fila..."
        : "Buscar jogo na biblioteca...";
  search.style.visibility =
    page === "library" || page === "backlog" ? "visible" : "hidden";
  if (page === "dashboard") renderDashboard();
  if (page === "library") renderList();
  if (page === "backlog") renderBacklog();
  if (page === "stats") renderAnalytics();
  if (page === "activity") renderActivity();
  if (page === "profile") renderProfile();
  renderStats();
  window.scrollTo({ top: 0, behavior: "smooth" });
}
function enterProject() {
  const workspace = document.getElementById("workspace");
  if (workspace) workspace.classList.add("visible");
  navigateTo("dashboard");
}
function showLibrary() {
  navigateTo("library");
}
function selectGame(i) {
  selected = i;
  if (!games[selected]) return;
  document
    .querySelectorAll(".page-view")
    .forEach((el) => el.classList.remove("active"));
  document.getElementById("detail-view").classList.add("active");
  document.getElementById("page-kicker").textContent = "FICHA DO JOGO";
  document.getElementById("page-title").textContent = games[selected].title;
  document.getElementById("page-description").textContent =
    "Detalhes, progresso e histórico desta jornada.";
  document.getElementById("search").style.visibility = "hidden";
  document
    .querySelectorAll(".nav-item")
    .forEach((btn) =>
      btn.classList.toggle("active", btn.dataset.page === "library"),
    );
  renderDetail();
  window.scrollTo({ top: 0, behavior: "smooth" });
}
function renderStats() {
  const total = totalHoursAll();
  const totalEl = document.getElementById("total"),
    startedEl = document.getElementById("started"),
    finishedEl = document.getElementById("finished");
  if (totalEl) totalEl.textContent = format(total);
  if (startedEl) startedEl.textContent = startedCount();
  if (finishedEl) finishedEl.textContent = completedCount();
  const lib = document.getElementById("nav-library-count"),
    back = document.getElementById("nav-backlog-count");
  if (lib) lib.textContent = games.length;
  if (back) back.textContent = backlogCount();
}
function renderList() {
  const q = (document.getElementById("search")?.value || "")
    .trim()
    .toLocaleLowerCase("pt-BR");
  let arr = games.filter((g) => {
    const st = status(g);
    const ok =
      filterMode === "todos" ||
      (filterMode === "andamento" &&
        ["Em andamento", "Rejogando", "Fazendo extras"].includes(st)) ||
      (filterMode === "nao" && st === "Não iniciado") ||
      (filterMode === "zerados" && st === "Zerado") ||
      (filterMode === "pausados" && ["Pausado", "Desistiu"].includes(st));
    return (
      ok &&
      (String(g.title) + " " + String(g.genre) + " " + String(g.platform || ""))
        .toLocaleLowerCase("pt-BR")
        .includes(q)
    );
  });
  const sort = document.getElementById("sort-library")?.value || "manual";
  if (sort === "az")
    arr.sort((a, b) => a.title.localeCompare(b.title, "pt-BR"));
  if (sort === "za")
    arr.sort((a, b) => b.title.localeCompare(a.title, "pt-BR"));
  if (sort === "short" || sort === "long") {
    const value = (g) => {
      const n = String(g.campaign || "").match(/[\d]+(?:[,.][\d]+)?/);
      return n ? Number(n[0].replace(",", ".")) : 99999;
    };
    arr.sort((a, b) =>
      sort === "short" ? value(a) - value(b) : value(b) - value(a),
    );
  }
  const list = document.getElementById("list");
  if (!list) return;
  list.classList.toggle("list-mode", libraryLayout === "list");
  document.getElementById("count").textContent =
    `${arr.length} de ${games.length} títulos`;
  document.getElementById("library-total").textContent =
    `${games.length} jogos na coleção`;
  document.getElementById("library-results").textContent =
    `${arr.length} ${arr.length === 1 ? "jogo encontrado" : "jogos encontrados"}`;
  list.innerHTML =
    arr
      .map((g) => {
        const i = games.indexOf(g),
          st = status(g),
          img = gameImage(g),
          pct =
            st === "Zerado"
              ? 100
              : Math.max(0, Math.min(100, Number(g.progress) || 0));
        const playButton =
          st === "Não iniciado" || st === "Zerado"
            ? `<button type="button" onclick="event.stopPropagation();startGame(${i})">${st === "Zerado" ? "↻ Rejogar" : "▶ Começar"}
              </button>`
            : "";
        return `<article class="game-card" draggable="true" data-game-index="${i}" ondragstart="dragGameStart(event,${i})" ondragover="dragGameOver(event)" ondrop="dropGame(event,${i})" ondragend="dragGameEnd(event)" onclick="selectGame(${i})">
          <div class="card-cover">
          <div class="cover-initials">${escapeHtml(initials(g.title))}
          </div>${img ? `<img src="${escapeHtml(img)}" alt="Capa de ${escapeHtml(g.title)}" loading="lazy" onerror="this.style.display='none'">` : ""}
          <div class="cover-shade">
          </div>
          <span class="cover-status">${statusText(g)}
          </span>${
            st === "Não iniciado"
              ? `<span class="cover-priority">Prioridade ${priorityOf(g).toLowerCase()}
          </span>`
              : ""
          }
          </div>
          <div class="card-body">
          <h3 class="card-title">${escapeHtml(g.title)}
          </h3>
          <div class="card-genre">${escapeHtml(g.genre || "Gênero não informado")}
          </div>
          <div class="card-progress">
          <span style="width:${pct}%">
          </span>
          </div>
          <div class="card-meta">
          <span>${escapeHtml(g.platform || "Plataforma não informada")}
          </span>
          <span>${escapeHtml(g.campaign || "—")} campanha
          </span>
          </div>
          <div class="card-quick">${playButton}
          <button type="button" onclick="event.stopPropagation();selectGame(${i})">Ver detalhes
          </button>
          </div>
          </div>
          </article>`;
      })
      .join("") ||
    '<div class="empty">Nenhum jogo encontrado. Ajuste os filtros ou adicione um novo título.</div>';
  document
    .querySelectorAll("#library-view .filter")
    .forEach((btn) =>
      btn.classList.toggle(
        "active",
        btn.getAttribute("onclick")?.includes(`'${filterMode}'`),
      ),
    );
  // Mantém os resumos sincronizados sempre que um registro muda.
  if (document.getElementById("dashboard-view")) renderDashboard();
  if (document.getElementById("backlog-view")) renderBacklog();
}
function setFilter(f, el) {
  filterMode = f;
  document
    .querySelectorAll("#library-view .filter")
    .forEach((b) => b.classList.remove("active"));
  if (el) el.classList.add("active");
  renderList();
}
function setLibraryLayout(layout) {
  libraryLayout = layout;
  document
    .getElementById("grid-view-btn")
    .classList.toggle("active", layout === "grid");
  document
    .getElementById("list-view-btn")
    .classList.toggle("active", layout === "list");
  renderList();
}
function searchGames() {
  if (currentPage === "library") renderList();
  else if (currentPage === "backlog") renderBacklog();
  else {
    navigateTo("library");
    renderList();
  }
}
function renderDashboard() {
  const dashboard = document.getElementById("dashboard-view");
  if (!dashboard) return;
  const active = games.find((g) =>
    ["Em andamento", "Rejogando", "Fazendo extras"].includes(status(g)),
  );
  const queue = games
    .filter((g) => status(g) === "Não iniciado")
    .sort(
      (a, b) =>
        ({ Alta: 0, Média: 1, Baixa: 2 })[priorityOf(a)] -
        { Alta: 0, Média: 1, Baixa: 2 }[priorityOf(b)],
    )
    .slice(0, 4);
  const done = completedCount(),
    backlog = backlogCount(),
    hoursTotal = totalHoursAll(),
    progress = games.length ? Math.round((done / games.length) * 100) : 0;
  const art = active ? gameImage(active) : "";
  const activeIndex = active ? games.indexOf(active) : -1;
  dashboard.innerHTML = `<div class="dash-welcome">
    <div class="welcome-main">
    <div class="brand-kicker">BEM-VINDO À SUA CENTRAL
    </div>
    <h2>Uma biblioteca organizada. 
    <span style="color:var(--gt-gold2)">Novas histórias pela frente.
    </span>
    </h2>
    <p>Seu próximo jogo está mais perto. Acompanhe suas campanhas, priorize sua fila e registre cada conquista no seu ritmo.
    </p>
    <button class="control primary" onclick="navigateTo('backlog')">Explorar minha fila →
    </button>
    </div>
    <div class="weekly-goal">
    <div class="weekly-goal-top">
    <span>SEU PROGRESSO
    </span>
    <span>CONCLUÍDOS
    </span>
    </div>
    <div class="goal-ring" style="--goal:${progress}%">
    <strong>${progress}%
    </strong>
    </div>
    <p>${done} de ${games.length} jogos zerados
    </p>
    </div>
    </div>
 
    <div class="stat-grid">
    <div class="stat-card">
    <div class="stat-top">
    <span>NA BIBLIOTECA
    </span>
    <span class="stat-symbol">▤
    </span>
    </div>
    <div class="stat-value">${games.length}
    </div>
    <div class="stat-foot">Jogos registrados
    </div>
    </div>
    <div class="stat-card">
    <div class="stat-top">
    <span>NA FILA
    </span>
    <span class="stat-symbol">◷
    </span>
    </div>
    <div class="stat-value">${backlog}
    </div>
    <div class="stat-foot">Esperando sua próxima sessão
    </div>
    </div>
    <div class="stat-card">
    <div class="stat-top">
    <span>EM JORNADA
    </span>
    <span class="stat-symbol">▶
    </span>
    </div>
    <div class="stat-value">${startedCount()}
    </div>
    <div class="stat-foot">Jogos em andamento ou extras
    </div>
    </div>
    <div class="stat-card">
    <div class="stat-top">
    <span>TEMPO REGISTRADO
    </span>
    <span class="stat-symbol">◴
    </span>
    </div>
    <div class="stat-value">${escapeHtml(format(hoursTotal))}
    </div>
    <div class="stat-foot">Somando campanhas, extras e rejogadas
    </div>
    </div>
    </div>
 
    <div class="dash-columns">
    <div class="dash-panel">
    <div class="panel-title-row">
    <h3>Continue de onde parou
    </h3>
    <button class="text-link" onclick="navigateTo('library')">Ver biblioteca →
    </button>
    </div>${
      active
        ? `<div class="continue-card">
   <div class="continue-art">${art ? `<img src="${escapeHtml(art)}" alt="Capa de ${escapeHtml(active.title)}" onerror="this.style.display='none'">` : ""}
   </div>
   <div class="continue-info">
   <small>JOGANDO AGORA
   </small>
   <h4>${escapeHtml(active.title)}
   </h4>
   <p>${escapeHtml(active.genre || "")} · ${escapeHtml(active.played || "0h")} registrados
   </p>
   <div class="continue-actions">
   <button onclick="selectGame(${activeIndex})">Abrir jornada
   </button>
   <button onclick="resetGameFromDashboard(${activeIndex})">Atualizar horas
   </button>
   </div>
   </div>
   </div>`
        : `<div class="empty-state">Nenhum jogo em andamento no momento. Escolha um título da sua fila para começar uma nova jornada.
   </div>`
    }
    </div>
    <div class="dash-panel">
    <div class="panel-title-row">
    <h3>Próximos da fila
    </h3>
    <button class="text-link" onclick="navigateTo('backlog')">Ver minha fila →
    </button>
    </div>${
      queue.length
        ? `<div class="queue-list">${queue
            .map(
              (
                g,
                i,
              ) => `<div class="queue-item" onclick="selectGame(${games.indexOf(g)})">
   <span class="queue-rank">0${i + 1}
   </span>
   <div style="min-width:0">
   <strong>${escapeHtml(g.title)}
   </strong>
   <small>${escapeHtml(g.campaign || "Duração não informada")} · ${escapeHtml(g.genre || "")}
   </small>
   </div>
   <span class="queue-priority">${priorityOf(g)}
   </span>
   </div>`,
            )
            .join("")}
   </div>`
        : '<div class="empty-state">Sua fila está vazia. Adicione jogos para planejar suas próximas aventuras.</div>'
    }
    </div>
    </div>`;
}
function resetGameFromDashboard(i) {
  selected = i;
  resetGame();
}
function renderBacklog() {
  const root = document.getElementById("backlog-view");
  if (!root) return;
  const q = (document.getElementById("search")?.value || "")
    .trim()
    .toLocaleLowerCase("pt-BR");
  let arr = games.filter(
    (g) =>
      status(g) === "Não iniciado" &&
      (String(g.title) + " " + String(g.genre) + " " + String(g.platform || ""))
        .toLocaleLowerCase("pt-BR")
        .includes(q),
  );
  if (backlogPriority !== "todas")
    arr = arr.filter((g) => priorityOf(g) === backlogPriority);
  const rank = { Alta: 0, Média: 1, Baixa: 2 };
  arr.sort((a, b) =>
    backlogSort === "az"
      ? a.title.localeCompare(b.title, "pt-BR")
      : rank[priorityOf(a)] - rank[priorityOf(b)],
  );
  const estimated = arr.reduce(
    (sum, g) =>
      sum +
      (Number(
        (String(g.campaign || "").match(/[\d]+(?:[,.][\d]+)?/) ||
          [])[0]?.replace(",", "."),
      ) || 0),
    0,
  );
  root.innerHTML = `<div class="backlog-hero">
    <div>
    <div class="brand-kicker">SUA LISTA DE DESEJOS
    </div>
    <h2>O que vamos jogar depois?
    </h2>
    <p>Priorize seus títulos e monte uma fila que combine com seu momento.
    </p>
    </div>
    <div style="text-align:right">
    <div class="backlog-number">${backlogCount()}
    </div>
    <div class="brand-kicker">JOGOS PENDENTES
    </div>
    </div>
    </div>
    <div class="backlog-filters">
    <select class="priority-select" onchange="backlogPriority=this.value;renderBacklog()">
    <option value="todas" ${backlogPriority === "todas" ? "selected" : ""}>Todas as prioridades
    </option>
    <option value="Alta" ${backlogPriority === "Alta" ? "selected" : ""}>Prioridade alta
    </option>
    <option value="Média" ${backlogPriority === "Média" ? "selected" : ""}>Prioridade média
    </option>
    <option value="Baixa" ${backlogPriority === "Baixa" ? "selected" : ""}>Prioridade baixa
    </option>
    </select>
    <select class="priority-select" onchange="backlogSort=this.value;renderBacklog()">
    <option value="prioridade" ${backlogSort === "prioridade" ? "selected" : ""}>Ordenar por prioridade
    </option>
    <option value="az" ${backlogSort === "az" ? "selected" : ""}>Nome: A a Z
    </option>
    </select>
    <span style="font-size:9px;color:#858a92;margin-left:auto">${arr.length} jogos · cerca de ${Math.round(estimated)}h de campanha principal
    </span>
    </div>
    <div class="backlog-list">${
      arr
        .map((g) => {
          const i = games.indexOf(g),
            img = gameImage(g);
          return `<div class="backlog-row" onclick="selectGame(${i})">
          <div class="backlog-row-art">${img ? `<img src="${escapeHtml(img)}" alt="" onerror="this.style.display='none'">` : escapeHtml(initials(g.title))}
          </div>
          <div class="backlog-row-content">
          <strong>${escapeHtml(g.title)}
          </strong>
          <small>${escapeHtml(g.genre || "Gênero não informado")} · ${escapeHtml(g.campaign || "Duração a confirmar")}
          </small>
          <span class="priority-label priority-${priorityOf(g) === "Alta" ? "alta" : priorityOf(g) === "Média" ? "media" : "baixa"}">Prioridade ${priorityOf(g)}
          </span>
          </div>
          <button class="text-link" onclick="event.stopPropagation();startGame(${i})">▶ Iniciar
          </button>
          </div>`;
        })
        .join("") ||
      '<div class="empty-state" style="grid-column:1/-1">Não há jogos com esses filtros. Seu próximo jogo pode estar na biblioteca.</div>'
    }
    </div>`;
}
function renderAnalytics() {
  const root = document.getElementById("stats-view");
  if (!root) return;
  const total = games.length,
    done = completedCount(),
    backlog = backlogCount(),
    active = startedCount(),
    totalTime = totalHoursAll();
  const groups = [
    ["Zerados", done],
    [
      "Em andamento",
      games.filter((g) =>
        ["Em andamento", "Rejogando", "Fazendo extras"].includes(status(g)),
      ).length,
    ],
    ["Na fila", backlog],
    [
      "Pausados / abandonados",
      games.filter((g) => ["Pausado", "Desistiu"].includes(status(g))).length,
    ],
  ];
  const max = Math.max(1, ...groups.map((x) => x[1]));
  const genres = {};
  games.forEach((g) => {
    const name =
      (g.genre || "Não informado").split("·")[0].trim() || "Não informado";
    genres[name] = (genres[name] || 0) + 1;
  });
  const topGenres = Object.entries(genres)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6),
    maxGenre = Math.max(1, ...topGenres.map((x) => x[1]));
  const now = new Date(),
    months = [];
  for (let n = 5; n >= 0; n--) {
    const d = new Date(now.getFullYear(), now.getMonth() - n, 1);
    months.push({
      year: d.getFullYear(),
      month: d.getMonth(),
      label: d.toLocaleDateString("pt-BR", { month: "short" }),
      count: 0,
    });
  }
  games.forEach((g) => {
    const records = Array.isArray(g.completionHistory)
      ? g.completionHistory
      : [];
    const dates = records.length
      ? records.map((r) => r.date)
      : [g.completionDate].filter(Boolean);
    dates.forEach((value) => {
      if (!value) return;
      const [y, m] = value.split("-").map(Number);
      const found = months.find((x) => x.year === y && x.month === m - 1);
      if (found) found.count++;
    });
  });
  const maxMonth = Math.max(1, ...months.map((m) => m.count));
  const mostPlayed = games
    .slice()
    .sort((a, b) => totalHoursForGame(b) - totalHoursForGame(a))[0];
  root.innerHTML = `<div class="stat-grid">
    <div class="stat-card">
    <div class="stat-top">
    <span>JOGOS ZERADOS
    </span>
    <span class="stat-symbol">✓
    </span>
    </div>
    <div class="stat-value">${done}
    </div>
    <div class="stat-foot">${total ? Math.round((done / total) * 100) : 0}% da biblioteca
    </div>
    </div>
    <div class="stat-card">
    <div class="stat-top">
    <span>HORAS REGISTRADAS
    </span>
    <span class="stat-symbol">◴
    </span>
    </div>
    <div class="stat-value">${escapeHtml(format(totalTime))}
    </div>
    <div class="stat-foot">Tempo total de jogo informado
    </div>
    </div>
    <div class="stat-card">
    <div class="stat-top">
    <span>JOGOS ATIVOS
    </span>
    <span class="stat-symbol">▶
    </span>
    </div>
    <div class="stat-value">${active}
    </div>
    <div class="stat-foot">Em andamento, extras ou rejogando
    </div>
    </div>
    <div class="stat-card">
    <div class="stat-top">
    <span>NA FILA
    </span>
    <span class="stat-symbol">◷
    </span>
    </div>
    <div class="stat-value">${backlog}
    </div>
    <div class="stat-foot">Aguardando sua vez
    </div>
    </div>
    </div>
    <div class="analytics-grid">
    <div class="analytics-panel">
    <h3>Como está sua biblioteca?
    </h3>
    <p>Distribuição dos jogos por status atual.
    </p>
    <div class="chart-list">${groups
      .map(
        ([name, value]) => `<div class="chart-row">
    <span>${name}
    </span>
    <div class="chart-track">
    <div class="chart-fill" style="width:${(value / max) * 100}%">
    </div>
    </div>
    <strong>${value}
    </strong>
    </div>`,
      )
      .join("")}
    </div>
    </div>
    <div class="analytics-panel">
    <h3>Gêneros da sua coleção
    </h3>
    <p>Os gêneros principais registrados nos seus jogos.
    </p>
    <div class="chart-list">${topGenres
      .map(
        ([name, value]) => `<div class="chart-row">
    <span>${escapeHtml(name)}
    </span>
    <div class="chart-track">
    <div class="chart-fill" style="width:${(value / maxGenre) * 100}%">
    </div>
    </div>
    <strong>${value}
    </strong>
    </div>`,
      )
      .join("")}
    </div>
    </div>
    <div class="analytics-panel">
    <h3>Conclusões recentes
    </h3>
    <p>Jogos zerados nos últimos seis meses.
    </p>
    <div class="chart-months">${months
      .map(
        (m) => `<div class="month-col">
    <strong>${m.count}
    </strong>
    <div class="month-bar-wrap">
    <div class="month-bar" style="height:${Math.max(2, (m.count / maxMonth) * 100)}%">
    </div>
    </div>
    <small>${m.label}
    </small>
    </div>`,
      )
      .join("")}
    </div>
    </div>
    <div class="analytics-panel">
    <h3>Seu destaque
    </h3>
    <p>Um resumo baseado nos registros da sua biblioteca.
    </p>${
      mostPlayed && totalHoursForGame(mostPlayed) > 0
        ? `<div style="font-size:9px;color:#c4a777;letter-spacing:.1em">MAIS TEMPO REGISTRADO
    </div>
    <div style="font-size:21px;font-weight:600;margin:7px 0">${escapeHtml(mostPlayed.title)}
    </div>
    <div style="font-size:12px;color:#d6c29a">${escapeHtml(format(totalHoursForGame(mostPlayed)))}
    </div>`
        : '<div class="empty-state">Registre suas horas jogadas para descobrir seus destaques.</div>'
    }
    <div class="insight-strip">
    <span class="insight-chip">Biblioteca: 
    <b>${total} jogos
    </b>
    </span>
    <span class="insight-chip">Conclusões: 
    <b>${done}
    </b>
    </span>
    <span class="insight-chip">Tempo médio por jogo zerado: 
    <b>${done ? format(doneTime / done) : "—"}
    </b>
    </span>
    </div>
    </div>
    </div>`;
}
function addGame() {
  const modal = document.createElement("div");
  modal.id = "add-game-modal";
  modal.className = "hours-modal-backdrop";
  modal.innerHTML = `<div class="hours-modal" role="dialog" aria-modal="true">
    <button class="hours-modal-close" type="button" onclick="document.getElementById('add-game-modal')?.remove()">×
    </button>
    <div class="hours-modal-kicker">NOVA ADIÇÃO
    </div>
    <h3>Adicionar jogo à biblioteca
    </h3>
    <p>Inclua um novo título. Depois você poderá atualizar os detalhes, a prioridade e o progresso.
    </p>
    <form id="add-game-form">
    <div class="edit-form">
    <div class="edit-field full">
    <label for="new-game-title">Nome do jogo *
    </label>
    <input id="new-game-title" name="title" required placeholder="Ex.: Hollow Knight" maxlength="100">
    </div>
    <div class="edit-field full">
    <label for="new-game-source">Link da Steam ou loja oficial (opcional)
    </label>
    <input id="new-game-source" name="sourceUrl" type="url" placeholder="https://store.steampowered.com/app/..." maxlength="500">
    </div>
    <div class="edit-field full">
    <label for="new-game-trailer">Link do trailer no YouTube (opcional)
    </label>
    <input id="new-game-trailer" name="trailerUrl" type="url" placeholder="https://youtu.be/..." maxlength="500">
    </div>
    <div class="edit-field">
    <label for="new-game-platform">Plataforma
    </label>
    <select id="new-game-platform">
    <option>PC
    </option>
    <option>PlayStation
    </option>
    <option>Xbox
    </option>
    <option>Nintendo Switch
    </option>
    <option>Mobile
    </option>
    <option>Outra
    </option>
    </select>
    </div>
    <div class="edit-field">
    <label for="new-game-priority">Prioridade
    </label>
    <select id="new-game-priority">
    <option>Alta
    </option>
    <option selected>Média
    </option>
    <option>Baixa
    </option>
    </select>
    </div>
    </div>
    <div class="modal-actions">
    <button class="action alt" type="button" onclick="document.getElementById('add-game-modal')?.remove()">Cancelar
    </button>
    <button class="action" type="submit">Adicionar jogo
    </button>
    </div>
    </form>
    </div>`;
  document.body.appendChild(modal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.remove();
  });
  document.getElementById("new-game-title").focus();
  document
    .getElementById("add-game-form")
    .addEventListener("submit", async (e) => {
      e.preventDefault();
      const title = document.getElementById("new-game-title").value.trim();
      if (!title) return;
      if (
        games.some(
          (g) =>
            g.title.toLocaleLowerCase("pt-BR") ===
            title.toLocaleLowerCase("pt-BR"),
        )
      ) {
        alert("Esse jogo já está na sua biblioteca.");
        return;
      }
      const platform = document.getElementById("new-game-platform").value,
        priority = document.getElementById("new-game-priority").value,
        sourceUrl = document.getElementById("new-game-source").value.trim(),
        trailerUrl = document.getElementById("new-game-trailer").value.trim();
      modal.remove();
      await addGameLegacy(title, sourceUrl, trailerUrl);
      const g =
        games.find(
          (x) =>
            x.title.toLocaleLowerCase("pt-BR") ===
            title.toLocaleLowerCase("pt-BR"),
        ) || games[games.length - 1];
      if (g) {
        g.platform = platform;
        g.priority = priority;
        save();
        renderStats();
        if (currentPage === "dashboard") renderDashboard();
        if (currentPage === "library") renderList();
        if (currentPage === "backlog") renderBacklog();
        if (currentPage === "discover") renderDiscovery();
      }
    });
}
function editGame(index = selected) {
  const g = games[index];
  if (!g) return;
  const modal = document.createElement("div");
  modal.id = "edit-game-modal";
  modal.className = "hours-modal-backdrop";
  modal.innerHTML = `<div class="hours-modal" role="dialog" aria-modal="true">
    <button class="hours-modal-close" type="button" onclick="document.getElementById('edit-game-modal')?.remove()">×
    </button>
    <div class="hours-modal-kicker">PERSONALIZAR JOGO
    </div>
    <h3>Editar informações
    </h3>
    <p>Organize os dados que ajudam a planejar e acompanhar esta jornada.
    </p>
    <form id="edit-game-form">
    <div class="edit-form">
    <div class="edit-field full">
    <label>Nome
    </label>
    <input name="title" required maxlength="100" value="${escapeHtml(g.title)}">
    </div>
    <div class="edit-field">
    <label>Gênero
    </label>
    <input name="genre" value="${escapeHtml(g.genre || "")}">
    </div>
    <div class="edit-field">
    <label>Plataforma
    </label>
    <select name="platform">${[
      "PC",
      "PlayStation",
      "Xbox",
      "Nintendo Switch",
      "Mobile",
      "Outra",
    ]
      .map(
        (x) => `<option ${g.platform === x ? "selected" : ""}>${x}
    </option>`,
      )
      .join("")}
    </select>
    </div>
    <div class="edit-field">
    <label>Prioridade
    </label>
    <select name="priority">${["Alta", "Média", "Baixa"]
      .map(
        (x) => `<option ${priorityOf(g) === x ? "selected" : ""}>${x}
    </option>`,
      )
      .join("")}
    </select>
    </div>
    <div class="edit-field">
    <label>Estimativa da campanha
    </label>
    <input name="campaign" value="${escapeHtml(g.campaign || "")}">
    </div>
    <div class="edit-field full">
    <label>Link da capa (opcional)
    </label>
    <input name="coverUrl" type="url" value="${escapeHtml(g.coverUrl || "")}" placeholder="https://...">
    </div>
    <div class="edit-field full">
    <label>Minhas observações
    </label>
    <textarea name="notes" placeholder="Anotações, objetivos, DLCs...">${escapeHtml(g.notes || "")}
    </textarea>
    </div>
    </div>
    <div class="modal-actions">
    <button class="action alt" type="button" onclick="document.getElementById('edit-game-modal')?.remove()">Cancelar
    </button>
    <button class="action" type="submit">Salvar alterações
    </button>
    </div>
    </form>
    </div>`;
  document.body.appendChild(modal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.remove();
  });
  document.getElementById("edit-game-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const nextTitle = String(data.get("title") || "").trim();
    if (
      games.some(
        (x, j) =>
          j !== index &&
          x.title.toLocaleLowerCase("pt-BR") ===
            nextTitle.toLocaleLowerCase("pt-BR"),
      )
    ) {
      alert("Já existe um jogo com esse nome.");
      return;
    }
    g.title = nextTitle;
    g.genre = String(data.get("genre") || "").trim();
    g.platform = String(data.get("platform") || "PC");
    g.priority = String(data.get("priority") || "Média");
    g.campaign = String(data.get("campaign") || "A confirmar").trim();
    g.coverUrl = String(data.get("coverUrl") || "").trim();
    g.notes = String(data.get("notes") || "").trim();
    modal.remove();
    save();
    renderStats();
    renderDetail();
    if (currentPage === "library") renderList();
    if (currentPage === "dashboard") renderDashboard();
    if (currentPage === "backlog") renderBacklog();
  });
}
function exportLibrary() {
  const payload = {
    app: "GameTrack",
    version: 1,
    exportedAt: new Date().toISOString(),
    games,
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "gametrack-backup.json";
  a.click();
  URL.revokeObjectURL(url);
}
function importLibrary(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const raw = JSON.parse(reader.result);
      const list = Array.isArray(raw) ? raw : raw.games;
      if (
        !Array.isArray(list) ||
        !list.every((g) => g && typeof g.title === "string")
      )
        throw new Error("Arquivo inválido");
      if (
        !confirm(
          `Importar ${list.length} jogos? A biblioteca atual será substituída.`,
        )
      )
        return;
      games = list.map((g, i) =>
        normalizeGameRecord({ ...g, order: String(i + 1).padStart(3, "0") }),
      );
      selected = 0;
      save();
      renderStats();
      navigateTo("dashboard");
      alert("Biblioteca importada com sucesso.");
    } catch (e) {
      alert(
        "Não foi possível importar. Selecione um backup JSON válido do GameTrack.",
      );
    }
  };
  reader.readAsText(file);
  event.target.value = "";
}
function renderDetail() {
  renderDetailLegacy();
  const heading = document.querySelector(".game-heading");
  if (heading && !heading.querySelector(".detail-edit-button"))
    heading.insertAdjacentHTML(
      "beforeend",
      `<button class="detail-edit-button" onclick="editGame(${selected})">✎ Editar informações do jogo
        </button>`,
    );
  if (games[selected]?.notes) {
    const award = document.querySelector("#detail .award");
    if (award)
      award.insertAdjacentHTML(
        "afterend",
        `<div class="section">Minhas observações
          </div>
          <div class="award">${escapeHtml(games[selected].notes)}
          </div>`,
      );
  }
  renderGameAwardsSection();
  renderGameCinematicScene();
}
function renderGameAwardsSection() {
  const game = games[selected];
  const heading = [...document.querySelectorAll("#detail .section")].find(
    (node) => node.textContent.trim() === "The Game Awards",
  );
  if (!game || !heading) return;
  document
    .querySelectorAll("#detail .research-status,#detail .research-links")
    .forEach((node) => node.remove());
  let stale = heading.nextElementSibling;
  while (
    stale &&
    ["award", "research-status", "research-links"].some((name) =>
      stale.classList.contains(name),
    )
  ) {
    const next = stale.nextElementSibling;
    stale.remove();
    stale = next;
  }
  const entries = Array.isArray(game.gameAwards) ? game.gameAwards : [];
  const rows = entries
    .map((entry, index) => ({ entry, index }))
    .sort(
      (a, b) =>
        b.entry.ceremonyYear - a.entry.ceremonyYear ||
        a.entry.category.localeCompare(b.entry.category, "pt-BR"),
    )
    .map(({ entry, index }) => {
      const result = entry.result === "WINNER" ? "Vencedor" : "Indicado";
      const source = /^https:\/\//i.test(entry.sourceUrl || "")
        ? `<a class="gt-award-source" href="${escapeHtml(entry.sourceUrl)}" target="_blank" rel="noopener noreferrer">Fonte ↗
          </a>`
        : "";
      return `<li class="gt-award-row">
        <div class="gt-award-copy">
        <span class="gt-award-result ${entry.result === "WINNER" ? "is-winner" : "is-nominated"}">${result}
        </span>
        <strong>${escapeHtml(entry.category)}
        </strong>
        <span class="gt-award-year">Edição ${entry.ceremonyYear}
        </span>${source}
        </div>
        <div class="gt-award-actions">
        <button class="gt-award-edit" type="button" aria-label="Editar ${escapeHtml(entry.category)}" onclick="openGameAwardEditor(${index})">Editar
        </button>
        <button class="gt-award-remove" type="button" aria-label="Remover ${escapeHtml(entry.category)}" onclick="removeGameAward(${index})">Remover
        </button>
        </div>
        </li>`;
    })
    .join("");
  const body = entries.length
    ? `<ul class="gt-award-list">${rows}
      </ul>`
    : '<p class="gt-award-empty">Sem indicações ou vitórias registradas no The Game Awards.</p>';
  heading.insertAdjacentHTML(
    "afterend",
    `<div class="gt-awards-panel">${body}
      <button class="gt-award-add" type="button" onclick="openGameAwardEditor()">＋ Adicionar reconhecimento
      </button>
      </div>`,
  );
}
function openGameAwardEditor(editIndex = null) {
  const game = games[selected];
  if (!game) return;
  const existing = editIndex === null ? null : game.gameAwards?.[editIndex];
  const modal = document.createElement("div");
  modal.className = "hours-modal-backdrop";
  modal.id = "gt-award-editor";
  modal.innerHTML = `<form class="hours-modal gt-award-form" role="dialog" aria-modal="true" aria-labelledby="gt-award-title">
    <button class="hours-modal-close" type="button" aria-label="Fechar" onclick="document.getElementById('gt-award-editor')?.remove()">×
    </button>
    <div class="hours-modal-kicker">THE GAME AWARDS
    </div>
    <h3 id="gt-award-title">${existing ? "Editar reconhecimento" : "Adicionar reconhecimento"}
    </h3>
    <label>Ano da cerimônia
    <input name="ceremonyYear" type="number" inputmode="numeric" min="2014" max="2100" required value="${existing?.ceremonyYear || ""}" placeholder="2024">
    </label>
    <label>Categoria oficial
    <input name="category" type="text" required maxlength="100" value="${escapeHtml(existing?.category || "")}" placeholder="Melhor Direção de Arte">
    </label>
    <label>Resultado
    <select name="result" required>
    <option value="NOMINATED" ${existing?.result !== "WINNER" ? "selected" : ""}>Indicado
    </option>
    <option value="WINNER" ${existing?.result === "WINNER" ? "selected" : ""}>Vencedor
    </option>
    </select>
    </label>
    <label>Fonte oficial (opcional)
    <input name="sourceUrl" type="url" value="${escapeHtml(existing?.sourceUrl || "")}" placeholder="https://thegameawards.com/rewind/year-2024">
    </label>
    <div class="gt-award-form-actions">
    <button class="gt-award-cancel" type="button" onclick="document.getElementById('gt-award-editor')?.remove()">Cancelar
    </button>
    <button class="gt-award-save" type="submit">Salvar registro
    </button>
    </div>
    </form>`;
  modal.addEventListener("click", (event) => {
    if (event.target === modal) modal.remove();
  });
  modal.querySelector("form").addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const year = Number(data.get("ceremonyYear"));
    const category = String(data.get("category") || "").trim();
    const result = String(data.get("result"));
    const sourceUrl = String(data.get("sourceUrl") || "").trim();
    if (!category || !Number.isInteger(year) || year < 2014 || year > 2100) {
      alert("Informe uma edição e uma categoria válidas.");
      return;
    }
    if (sourceUrl && !/^https:\/\//i.test(sourceUrl)) {
      alert("A fonte deve usar um endereço HTTPS.");
      return;
    }
    const entry = {
      ceremonyYear: year,
      category,
      result: result === "WINNER" ? "WINNER" : "NOMINATED",
      ...(sourceUrl ? { sourceUrl } : {}),
    };
    if (editIndex === null) {
      if (
        game.gameAwards.some(
          (item) =>
            item.ceremonyYear === year &&
            item.category.toLocaleLowerCase("pt-BR") ===
              category.toLocaleLowerCase("pt-BR"),
        )
      ) {
        alert("Esta categoria já está registrada nesta edição.");
        return;
      }
      game.gameAwards.push(entry);
    } else game.gameAwards[editIndex] = entry;
    modal.remove();
    save();
    renderDetail();
  });
  document.body.appendChild(modal);
  modal.querySelector('input[name="ceremonyYear"]').focus();
}
function removeGameAward(index) {
  const game = games[selected];
  if (!game?.gameAwards?.[index]) return;
  game.gameAwards.splice(index, 1);
  save();
  renderDetail();
}
const gtTrailerCache = new Map();
function renderGameCinematicScene() {
  const game = games[selected],
    hero = document.querySelector("#detail .game-detail-hero");
  if (!game || !hero) return;
  game.imageAlt = game.imageAlt || `Cena de ${game.title}`;
  game.coverImageUrl = game.coverImageUrl || gameImage(game);
  game.cinematicImageUrl =
    game.cinematicImageUrl || gameCinematicSources(game)[0] || "";
  game.imageSource = game.imageSource || "Steam Store";
  const backdrop = document.createElement("div");
  backdrop.className = "gt-cinematic-backdrop";
  backdrop.setAttribute("aria-hidden", "true");
  const image = document.createElement("img");
  image.alt = "";
  image.loading = "lazy";
  const sources = gameCinematicSources(game);
  let attempt = 0;
  image.onerror = () => {
    attempt += 1;
    if (attempt < sources.length) image.src = sources[attempt];
    else backdrop.classList.add("is-unavailable");
  };
  if (sources.length) image.src = sources[0];
  else backdrop.classList.add("is-unavailable");
  backdrop.appendChild(image);
  hero.prepend(backdrop);
  const appId = Number(game.steamAppId || steamCoverIds[game.title]);
  const button = document.createElement("button");
  button.className = "gt-trailer-button";
  button.type = "button";
  button.textContent = "▶ Ver trailer";
  button.setAttribute("aria-label", `Reproduzir trailer de ${game.title}`);
  hero.appendChild(button);
  const fallbackUrl =
    game.sourceUrl ||
    (appId ? `https://store.steampowered.com/app/${appId}/` : "");
  const youtubeId = gtYouTubeId(game.trailerUrl);
  if (youtubeId) {
    const frame = document.createElement("iframe");
    frame.className = "gt-trailer-video";
    frame.src = `https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&mute=1&playsinline=1`;
    frame.title = `Trailer de ${game.title}`;
    frame.allow = "autoplay; encrypted-media; picture-in-picture";
    frame.allowFullscreen = true;
    frame.loading = "lazy";
    backdrop.appendChild(frame);
    backdrop.classList.add("is-playing");
    button.textContent = "Trailer no YouTube ↗";
    button.dataset.external = "true";
    button.dataset.url = game.trailerUrl;
  } else if (!appId) {
    button.textContent = fallbackUrl
      ? "Abrir página do jogo ↗"
      : "Trailer não cadastrado";
    button.dataset.external = "true";
    button.dataset.url = fallbackUrl;
    button.disabled = !fallbackUrl;
  }
  const play = async () => {
    try {
      let movie = game.steamTrailerUrl || gtTrailerCache.get(appId);
      if (movie === undefined) {
        const data = await gtSteamApi("details", { id: appId });
        const first = Array.isArray(data?.movies) ? data.movies[0] : null;
        movie =
          first?.webm?.max ||
          first?.webm?.["480"] ||
          first?.mp4?.max ||
          first?.mp4?.["480"] ||
          null;
        gtTrailerCache.set(appId, movie);
      }
      if (!movie) {
        button.textContent = "Ver trailer na Steam ↗";
        button.dataset.external = "true";
        button.dataset.url = fallbackUrl;
        button.disabled = !fallbackUrl;
        return;
      }
      let video = backdrop.querySelector("video");
      if (!video) {
        video = document.createElement("video");
        video.className = "gt-trailer-video";
        video.muted = true;
        video.playsInline = true;
        video.preload = "metadata";
        video.src = movie;
        video.setAttribute("aria-label", `Trecho de ${game.title}`);
        video.addEventListener("timeupdate", () => {
          if (video.currentTime >= 12) {
            video.pause();
            button.textContent = "↻ Repetir trecho";
          }
        });
        video.addEventListener(
          "ended",
          () => (button.textContent = "↻ Repetir trecho"),
        );
        backdrop.appendChild(video);
      }
      video.currentTime = 0;
      video
        .play()
        .then(() => {
          backdrop.classList.add("is-playing");
          button.textContent = "Ⅱ Pausar trecho";
        })
        .catch(() => {
          button.textContent = "▶ Reproduzir trecho";
        });
    } catch (e) {
      button.textContent = fallbackUrl
        ? "Ver trailer na Steam ↗"
        : "Trailer não disponível";
      button.dataset.external = "true";
      button.dataset.url = fallbackUrl;
      button.disabled = !fallbackUrl;
    }
  };
  button.addEventListener("click", () => {
    if (button.dataset.external === "true") {
      if (button.dataset.url)
        window.open(button.dataset.url, "_blank", "noopener");
      return;
    }
    const video = backdrop.querySelector("video");
    if (video && !video.paused) {
      video.pause();
      button.textContent = "▶ Continuar trailer";
    } else play();
  });
  if (!youtubeId && appId) play();
}
function gtYouTubeId(value) {
  try {
    const url = new URL(String(value || ""));
    if (
      ![
        "youtube.com",
        "www.youtube.com",
        "m.youtube.com",
        "youtu.be",
        "www.youtube-nocookie.com",
      ].includes(url.hostname)
    )
      return "";
    const id = url.hostname.includes("youtu.be")
      ? url.pathname.split("/").filter(Boolean)[0]
      : url.searchParams.get("v") ||
        url.pathname.match(/\/embed\/([^/?]+)/)?.[1];
    return /^[A-Za-z0-9_-]{11}$/.test(id || "") ? id : "";
  } catch (e) {
    return "";
  }
}
function save() {
  try {
    games.forEach((g, i) => (g.order = String(i + 1).padStart(3, "0")));
    localStorage.setItem("projetoGamerData", JSON.stringify(games));
  } catch (e) {
    console.warn("Não foi possível salvar os dados localmente.", e);
  }
}
function dragGameStart(event, index) {
  draggedGameIndex = index;
  event.dataTransfer.effectAllowed = "move";
  event.dataTransfer.setData("text/plain", String(index));
  event.currentTarget.classList.add("dragging");
}
function dragGameOver(event) {
  event.preventDefault();
  event.dataTransfer.dropEffect = "move";
  const card = event.target.closest(".game-card");
  if (card) card.classList.add("drag-over");
}
function dragGameEnd() {
  draggedGameIndex = null;
  document
    .querySelectorAll(".game-card")
    .forEach((el) => el.classList.remove("dragging", "drag-over"));
}
function dropGame(event, targetIndex) {
  event.preventDefault();
  event.stopPropagation();
  const source =
    draggedGameIndex !== null
      ? draggedGameIndex
      : Number(event.dataTransfer.getData("text/plain"));
  if (
    !Number.isInteger(source) ||
    source < 0 ||
    source >= games.length ||
    source === targetIndex
  )
    return;
  const [moved] = games.splice(source, 1);
  games.splice(targetIndex, 0, moved);
  games.forEach((g, i) => (g.order = String(i + 1).padStart(3, "0")));
  selected = games.indexOf(moved);
  save();
  renderStats();
  if (currentPage === "library") renderList();
  if (currentPage === "dashboard") renderDashboard();
}
// Primeira tela após a abertura do protótipo: painel geral.

renderStats();
renderList();
renderDashboard();
