export type Movie = {
  id: string;
  title: string;
  year: number;
  rating: string;
  genres: string[];
  description: string;
  gradient: string;
  heroGradient?: string;
  category: string;
};

export const movies: Movie[] = [
  // Trending Now
  {
    id: "t1",
    title: "The Midnight Protocol",
    year: 2024,
    rating: "TV-MA",
    genres: ["Sci-Fi", "Thriller", "Drama"],
    description: "In a near-future dystopia, an underground network of hackers attempts to dismantle a global surveillance AI before it initiates a permanent lockdown.",
    gradient: "linear-gradient(135deg, #2b0055, #0a0026)",
    heroGradient: "linear-gradient(to top, #141414 0%, transparent 100%), linear-gradient(to right, rgba(20,20,20,0.8) 0%, transparent 50%), linear-gradient(135deg, #16003b, #000000)",
    category: "Trending Now"
  },
  {
    id: "t2",
    title: "Shadows of the Crown",
    year: 2023,
    rating: "TV-14",
    genres: ["Fantasy", "Action"],
    description: "A disgraced knight must forge an alliance with a rogue sorcerer to reclaim the lost throne.",
    gradient: "linear-gradient(135deg, #5c0000, #1f0000)",
    category: "Trending Now"
  },
  {
    id: "t3",
    title: "Neon Echoes",
    year: 2024,
    rating: "R",
    genres: ["Cyberpunk", "Action", "Mystery"],
    description: "When her memories are hacked, a cybernetically enhanced detective delves into the neon-lit underbelly of Neo-Tokyo.",
    gradient: "linear-gradient(135deg, #004d4d, #001212)",
    category: "Trending Now"
  },
  {
    id: "t4",
    title: "Silent Horizon",
    year: 2022,
    rating: "PG-13",
    genres: ["Sci-Fi", "Adventure"],
    description: "Deep-space explorers make a terrifying discovery at the edge of the known universe.",
    gradient: "linear-gradient(135deg, #002b55, #000a26)",
    category: "Trending Now"
  },
  {
    id: "t5",
    title: "The Last Laugh",
    year: 2023,
    rating: "TV-MA",
    genres: ["Comedy", "Drama"],
    description: "An aging stand-up comedian goes on a final cross-country tour, reconnecting with estranged family.",
    gradient: "linear-gradient(135deg, #553a00, #261500)",
    category: "Trending Now"
  },
  // Popular on Netflix
  {
    id: "p1",
    title: "Crimson Skies",
    year: 2024,
    rating: "TV-MA",
    genres: ["Action", "Thriller"],
    description: "An elite pilot is framed for treason and must fly a stolen experimental aircraft to clear his name.",
    gradient: "linear-gradient(135deg, #800000, #2b0000)",
    category: "Popular on Netflix"
  },
  {
    id: "p2",
    title: "Whispering Pines",
    year: 2023,
    rating: "TV-14",
    genres: ["Mystery", "Horror"],
    description: "A family moves into an isolated cabin only to discover the surrounding forest harbors an ancient evil.",
    gradient: "linear-gradient(135deg, #003314, #001405)",
    category: "Popular on Netflix"
  },
  {
    id: "p3",
    title: "Urban Legends",
    year: 2024,
    rating: "R",
    genres: ["Horror", "Anthology"],
    description: "A chilling anthology series bringing the most terrifying modern urban myths to life.",
    gradient: "linear-gradient(135deg, #400040, #140014)",
    category: "Popular on Netflix"
  },
  {
    id: "p4",
    title: "Heartstrings",
    year: 2022,
    rating: "PG",
    genres: ["Romance", "Drama"],
    description: "Two rival musicians collaborate on a prestigious project, finding unexpected harmony on and off stage.",
    gradient: "linear-gradient(135deg, #55002b, #1a000d)",
    category: "Popular on Netflix"
  },
  {
    id: "p5",
    title: "The Heist Master",
    year: 2023,
    rating: "TV-MA",
    genres: ["Crime", "Action"],
    description: "A legendary thief comes out of retirement for one last impossible job: breaking into Europe's most secure vault.",
    gradient: "linear-gradient(135deg, #333300, #111100)",
    category: "Popular on Netflix"
  },
  // Top Picks for You
  {
    id: "tp1",
    title: "Quantum State",
    year: 2024,
    rating: "TV-MA",
    genres: ["Sci-Fi", "Action"],
    description: "A physicist discovers a way to jump between parallel realities, but someone is hunting him across dimensions.",
    gradient: "linear-gradient(135deg, #000066, #00001a)",
    heroGradient: "linear-gradient(to top, #141414 0%, transparent 100%), linear-gradient(to right, rgba(20,20,20,0.8) 0%, transparent 50%), linear-gradient(135deg, #00004d, #000000)",
    category: "Top Picks for You"
  },
  {
    id: "tp2",
    title: "Desert Rose",
    year: 2021,
    rating: "R",
    genres: ["Drama", "Western"],
    description: "In the unforgiving badlands, a lone drifter protects a young orphan from a ruthless gang of outlaws.",
    gradient: "linear-gradient(135deg, #663300, #1a0d00)",
    category: "Top Picks for You"
  },
  {
    id: "tp3",
    title: "Code Breakers",
    year: 2023,
    rating: "TV-14",
    genres: ["Documentary", "History"],
    description: "The untold story of the brilliant minds who cracked impossible WWII cyphers, changing the course of history.",
    gradient: "linear-gradient(135deg, #1a1a1a, #000000)",
    category: "Top Picks for You"
  },
  {
    id: "tp4",
    title: "Velocity",
    year: 2024,
    rating: "PG-13",
    genres: ["Sports", "Action"],
    description: "An underdog street racer gets a shot at the professional circuit and must overcome personal demons to win.",
    gradient: "linear-gradient(135deg, #005555, #001a1a)",
    category: "Top Picks for You"
  },
  {
    id: "tp5",
    title: "The Monarch",
    year: 2022,
    rating: "TV-MA",
    genres: ["Historical", "Drama"],
    description: "A sweeping epic detailing the rise to power of a ruthless queen who defied tradition to forge a massive empire.",
    gradient: "linear-gradient(135deg, #4d004d, #140014)",
    category: "Top Picks for You"
  },
  // Action Movies
  {
    id: "a1",
    title: "Bullet Train to Nowhere",
    year: 2023,
    rating: "R",
    genres: ["Action", "Thriller"],
    description: "Five assassins board a high-speed train and discover their separate missions are fatally intertwined.",
    gradient: "linear-gradient(135deg, #5c001f, #1a000a)",
    category: "Action Movies"
  },
  {
    id: "a2",
    title: "Rogue Agent",
    year: 2024,
    rating: "TV-MA",
    genres: ["Action", "Spy"],
    description: "A burned intelligence operative uncovers a global conspiracy and must clear his name before being silenced.",
    gradient: "linear-gradient(135deg, #002233, #000000)",
    category: "Action Movies"
  },
  {
    id: "a3",
    title: "Inferno Protocol",
    year: 2022,
    rating: "PG-13",
    genres: ["Action", "Disaster"],
    description: "A disgraced firefighter must lead a team into a blazing skyscraper inferno to rescue trapped civilians.",
    gradient: "linear-gradient(135deg, #802000, #2b0b00)",
    category: "Action Movies"
  },
  {
    id: "a4",
    title: "Steel Vengeance",
    year: 2023,
    rating: "R",
    genres: ["Action", "Martial Arts"],
    description: "A former assassin seeks revenge against the crime syndicate that betrayed him.",
    gradient: "linear-gradient(135deg, #333333, #000000)",
    category: "Action Movies"
  },
  {
    id: "a5",
    title: "Skyfall",
    year: 2024,
    rating: "PG-13",
    genres: ["Action", "Sci-Fi"],
    description: "As alien debris rains down on Earth, a special ops team must secure a powerful artifact before it falls into the wrong hands.",
    gradient: "linear-gradient(135deg, #001f4d, #000a1a)",
    category: "Action Movies"
  },
  // Anime
  {
    id: "an1",
    title: "Spirit Blades",
    year: 2023,
    rating: "TV-14",
    genres: ["Anime", "Fantasy", "Action"],
    description: "Young warriors master ancient spirit blades to defend their floating islands from the encroaching Nether Realm.",
    gradient: "linear-gradient(135deg, #4d0066, #14001a)",
    heroGradient: "linear-gradient(to top, #141414 0%, transparent 100%), linear-gradient(to right, rgba(20,20,20,0.8) 0%, transparent 50%), linear-gradient(135deg, #2b003b, #000000)",
    category: "Anime"
  },
  {
    id: "an2",
    title: "Mecha Soul",
    year: 2024,
    rating: "TV-MA",
    genres: ["Anime", "Mecha", "Sci-Fi"],
    description: "In a war-torn galaxy, a rebellious pilot discovers his giant mech possesses the consciousness of a legendary hero.",
    gradient: "linear-gradient(135deg, #004d00, #001400)",
    category: "Anime"
  },
  {
    id: "an3",
    title: "Tears of the Dragon",
    year: 2022,
    rating: "TV-PG",
    genres: ["Anime", "Drama", "Fantasy"],
    description: "A young girl befriends a mythical dragon, learning the secrets of the world and her own hidden heritage.",
    gradient: "linear-gradient(135deg, #004080, #001122)",
    category: "Anime"
  },
  {
    id: "an4",
    title: "Shadow Shinobi",
    year: 2023,
    rating: "TV-MA",
    genres: ["Anime", "Action", "Historical"],
    description: "A masterless ninja wanders feudal Japan, fighting corrupt warlords and seeking the truth behind his clan's massacre.",
    gradient: "linear-gradient(135deg, #660000, #1a0000)",
    category: "Anime"
  },
  {
    id: "an5",
    title: "Academy of Magic",
    year: 2024,
    rating: "TV-14",
    genres: ["Anime", "Comedy", "School"],
    description: "An ordinary teenager accidentally enrolls in an elite magical academy and must fake his way through classes while saving the world.",
    gradient: "linear-gradient(135deg, #660066, #1a001a)",
    category: "Anime"
  },
  // Continue Watching
  {
    id: "cw1",
    title: "The Endless Voyage",
    year: 2023,
    rating: "TV-MA",
    genres: ["Drama", "Sci-Fi"],
    description: "Generations live and die on a massive generation ship heading to a new home as societal structures crumble.",
    gradient: "linear-gradient(135deg, #202020, #0a0a0a)",
    category: "Continue Watching"
  },
  {
    id: "cw2",
    title: "Midnight Diner",
    year: 2021,
    rating: "TV-14",
    genres: ["Slice of Life", "Drama"],
    description: "A small diner open only from midnight to dawn attracts colorful characters seeking comfort food and conversation.",
    gradient: "linear-gradient(135deg, #593315, #170d05)",
    category: "Continue Watching"
  },
  {
    id: "cw3",
    title: "Silicon Dreams",
    year: 2024,
    rating: "TV-MA",
    genres: ["Comedy", "Tech"],
    description: "A satirical look at ambitious startup founders navigating the chaotic and cutthroat world of Silicon Valley.",
    gradient: "linear-gradient(135deg, #00334d, #000a14)",
    category: "Continue Watching"
  },
  {
    id: "cw4",
    title: "Lost in Time",
    year: 2022,
    rating: "PG",
    genres: ["Family", "Adventure"],
    description: "Three siblings discover a time machine in their grandfather's attic and embark on a hilarious journey through history.",
    gradient: "linear-gradient(135deg, #4d3300, #140d00)",
    category: "Continue Watching"
  },
  {
    id: "cw5",
    title: "The Silent Watcher",
    year: 2023,
    rating: "R",
    genres: ["Thriller", "Crime"],
    description: "A retired detective becomes obsessed with a cold case, uncovering corruption that reaches the highest levels of government.",
    gradient: "linear-gradient(135deg, #1f1f2e, #0a0a0f)",
    category: "Continue Watching"
  }
];

export const getHeroMovies = () => movies.filter(m => m.heroGradient);
