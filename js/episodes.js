const episodes = [
  {
    "season": 1,
    "number": "EP 01",
    "title": "Ryomen Sukuna",
    "image": "assets/ep1-s1.png",
    "alt": "Episode 1 Thumbnail",
    "description": "Yuji Itadori swallows a cursed finger to save his friends, becoming the host for the King of Curses.",
    "url": "https://www.hotstar.com/in/shows/jujutsu-kaisen/1271461634/ryomen-sukuna/1271461642/watch"
  },
  {
    "season": 1,
    "number": "EP 02",
    "title": "For Myself",
    "image": "assets/ep2-s1.png",
    "alt": "Episode 2 Thumbnail",
    "description": "Yuji wakes up in an unfamiliar room and faces Satoru Gojo, who delivers a chilling ultimatum about his execution.",
    "url": "https://www.hotstar.com/in/shows/jujutsu-kaisen/1271461634/for-myself/1271461643/watch"
  },
  {
    "season": 1,
    "number": "EP 03",
    "title": "Girl of Steel",
    "image": "assets/ep3-s1.png",
    "alt": "Episode 3 Thumbnail",
    "description": "Gojo, Yuji, and Megumi head out to pick up the third first-year student, Nobara Kugisaki, and immediately head into a cursed building.",
    "url": "https://www.hotstar.com/in/shows/jujutsu-kaisen/1271461634/girl-of-steel/1271461644/watch"
  },
  {
    "season": 1,
    "number": "EP 04",
    "title": "Curse Womb Must Die",
    "image": "assets/ep4-s1.png",
    "alt": "Episode 4 Thumbnail",
    "description": "The three first-years are dispatched to a juvenile detention center to rescue survivors after a mysterious cursed womb appears.",
    "url": "https://www.hotstar.com/in/shows/jujutsu-kaisen/1271461634/curse-womb-must-die/1271461646/watch"
  },
  {
    "season": 1,
    "number": "EP 05",
    "title": "Curse Womb Must Die -II-",
    "image": "assets/ep5-s1.png",
    "alt": "Episode 5 Thumbnail",
    "description": "Sukuna takes Yuji's body hostage by ripping out his heart, forcing Megumi to fight the King of Curses alone.",
    "url": "https://www.hotstar.com/in/shows/jujutsu-kaisen/1271461634/curse-womb-must-die-ii/1271461747/watch"
  },
  {
    "season": 1,
    "number": "EP 06",
    "title": "After Rain",
    "image": "assets/ep6-s1.png",
    "alt": "Episode 6 Thumbnail",
    "description": "Yuji finds himself inside Sukuna's innate domain, where Sukuna proposes a binding vow to resurrect him.",
    "url": "https://www.hotstar.com/in/shows/jujutsu-kaisen/1271461634/after-rain/1271461649/watch"
  },
  {
    "season": 1,
    "number": "EP 07",
    "title": "Assault",
    "image": "assets/ep7-s1.png",
    "alt": "Episode 7 Thumbnail",
    "description": "Gojo is ambushed by the special-grade cursed spirit Jogo and decides to turn the battle into a live teaching lesson for Yuji.",
    "url": "https://www.hotstar.com/in/shows/jujutsu-kaisen/1271461634/assault/1271461663/watch"
  },
  {
    "season": 1,
    "number": "EP 08",
    "title": "Boredom",
    "image": "assets/ep8-s1.png",
    "alt": "Episode 8 Thumbnail",
    "description": "Second-year students Maki, Toge, and Panda prepare Megumi and Nobara for the upcoming Kyoto Sister-School Goodwill Event.",
    "url": "https://www.hotstar.com/in/shows/jujutsu-kaisen/1271461634/boredom/1271461664/watch"
  },
  {
    "season": 1,
    "number": "EP 09",
    "title": "Small Fry and Reverse Retribution",
    "image": "assets/ep9-s1.png",
    "alt": "Episode 9 Thumbnail",
    "description": "Yuji pairs up with first-grade sorcerer Kento Nanami to investigate a series of bizarre murders inside a movie theater.",
    "url": "https://www.hotstar.com/in/shows/jujutsu-kaisen/1271461634/small-fry-and-reverse-retribution/1271461668/watch"
  },
  {
    "season": 1,
    "number": "EP 10",
    "title": "Idle Transfiguration",
    "image": "assets/ep10-s1.png",
    "alt": "Episode 10 Thumbnail",
    "description": "Yuji investigates Junpei Yoshino, an isolated high schooler who has secretly befriended the patch-faced curse, Mahito.",
    "url": "https://www.hotstar.com/in/shows/jujutsu-kaisen/1271461634/idle-transfiguration/1271461671/watch"
  },
  {
    "season": 1,
    "number": "EP 11",
    "title": "To You, Someday",
    "image": "assets/ep11-s1.png",
    "alt": "Episode 11 Thumbnail",
    "description": "Nanami engages Mahito in a deadly underground battle, while Yuji tries to connect with Junpei over movies and dinner.",
    "url": "https://www.hotstar.com/in/shows/jujutsu-kaisen/1271461634/narrow-minded/1271461744/watch"
  },
  {
    "season": 1,
    "number": "EP 12",
    "title": "To Yourself, Tomorrow",
    "image": "assets/ep12-s1.png",
    "alt": "Episode 12 Thumbnail",
    "description": "Mahito manipulates Junpei into attacking his school, forcing Yuji to crash the scene and fight his new friend.",
    "url": "https://www.hotstar.com/in/shows/jujutsu-kaisen/1271461634/to-you-someday/1271461726/watch"
  },
  {
    "season": 1,
    "number": "EP 13",
    "title": "Tomorrow",
    "image": "assets/ep13-s1.png",
    "alt": "Episode 13 Thumbnail",
    "description": "Fueled by rage over Mahito's cruelty, Yuji and Nanami team up for a desperate counterattack to exorcise the curse.",
    "url": "https://www.hotstar.com/in/shows/jujutsu-kaisen/1271461634/tomorrow/1271461696/watch"
  },
  {
    "season": 1,
    "number": "EP 14",
    "title": "Kyoto Sister School Exchange Event -Group Battle 0-",
    "image": "assets/ep14-s1.png",
    "alt": "Episode 14 Thumbnail",
    "description": "Yuji finally reveals to his mourning classmates that he is alive, just as the Kyoto team arrives to start the tournament.",
    "url": "https://www.hotstar.com/in/shows/jujutsu-kaisen/1271461634/kyoto-sister-school-exchange-event-group-battle-0/1271461699/watch"
  },
  {
    "season": 1,
    "number": "EP 15",
    "title": "Kyoto Sister School Exchange Event -Group Battle 1-",
    "image": "assets/ep15-s1.png",
    "alt": "Episode 15 Thumbnail",
    "description": "The group battle kicks off! The Kyoto students target Yuji to assassinate him, but Aoi Todo corners him first.",
    "url": "https://www.hotstar.com/in/shows/jujutsu-kaisen/1271461634/kyoto-sister-school-exchange-event-group-battle-1/1271461700/watch"
  },
  {
    "season": 1,
    "number": "EP 16",
    "title": "Kyoto Sister School Exchange Event -Group Battle 2-",
    "image": "assets/ep16-s1.png",
    "alt": "Episode 16 Thumbnail",
    "description": "Todo pushes Yuji to unlock his true potential, while Panda engages in a brutal showdown with Mechamaru.",
    "url": "https://www.hotstar.com/in/shows/jujutsu-kaisen/1271461634/kyoto-sister-school-exchange-event-group-battle-2/1271461701/watch"
  },
  {
    "season": 1,
    "number": "EP 17",
    "title": "Kyoto Sister School Exchange Event -Group Battle 3-",
    "image": "assets/ep17-s1.png",
    "alt": "Episode 17 Thumbnail",
    "description": "Maki Zen'in takes center stage, dealing with Miwa before clashing with her own twin sister, Mai.",
    "url": "https://www.hotstar.com/in/shows/jujutsu-kaisen/1271461634/kyoto-sister-school-exchange-event-group-battle-3/1271461702/watch"
  },
  {
    "season": 1,
    "number": "EP 18",
    "title": "Sage",
    "image": "assets/ep18-s1.png",
    "alt": "Episode 18 Thumbnail",
    "description": "Megumi fights Noritoshi Kamo, but their battle is interrupted when a massive, uninvited special-grade curse invades the arena.",
    "url": "https://www.hotstar.com/in/shows/jujutsu-kaisen/1271461634/sage/1271461703/watch"
  },
  {
    "season": 1,
    "number": "EP 19",
    "title": "Black Flash",
    "image": "assets/ep19-s1.png",
    "alt": "Episode 19 Thumbnail",
    "description": "Hanami severely injures the students, leaving it up to Yuji and Todo to step up. Yuji attempts to unleash Black Flash.",
    "url": "https://www.hotstar.com/in/shows/jujutsu-kaisen/1271461634/black-flash/1271461704/watch"
  },
  {
    "season": 1,
    "number": "EP 20",
    "title": "Nonstandard",
    "image": "assets/ep20-s1.png",
    "alt": "Episode 20 Thumbnail",
    "description": "Todo activates his bizarre Boogie Woogie technique, and Gojo steps in to demonstrate why he is feared by all spirits.",
    "url": "https://www.hotstar.com/in/shows/jujutsu-kaisen/1271461634/nonstandard/1271461705/watch"
  },
  {
    "season": 1,
    "number": "EP 21",
    "title": "Jujutsu Kaisen",
    "image": "assets/ep21-s1.png",
    "alt": "Episode 21 Thumbnail",
    "description": "After the attack, the exchange event continues in the most unexpected way possible: a high-stakes baseball match!",
    "url": "https://www.hotstar.com/in/shows/jujutsu-kaisen/1271461634/jujutsu-koshien/1271461708/watch"
  },
  {
    "season": 1,
    "number": "EP 22",
    "title": "The Origin of Blind Obedience",
    "image": "assets/ep22-s1.png",
    "alt": "Episode 22 Thumbnail",
    "description": "Yuji, Megumi, and Nobara are sent to investigate a string of mysterious deaths tied to Megumi’s old middle school.",
    "url": "https://www.hotstar.com/in/shows/jujutsu-kaisen/1271461634/the-origin-of-blind-obedience/1271461726/watch"
  },
  {
    "season": 1,
    "number": "EP 23",
    "title": "The Origin of Blind Obedience -II-",
    "image": "assets/ep23-s1.png",
    "alt": "Episode 23 Thumbnail",
    "description": "Megumi is forced into a corner by a powerful curse and pushes past his limits to unleash his incomplete Domain Expansion.",
    "url": "https://www.hotstar.com/in/shows/jujutsu-kaisen/1271461634/the-origin-of-blind-obedience-2/1271461729/watch"
  },
  {
    "season": 1,
    "number": "EP 24",
    "title": "Accomplices",
    "image": "assets/ep24-s1.png",
    "alt": "Episode 24 Thumbnail",
    "description": "Yuji and Nobara synchronize their attacks in a high-stakes battle against the Death Painting brothers, Eso and Kechizu.",
    "url": "https://www.hotstar.com/in/shows/jujutsu-kaisen/1271461634/accomplices/1271461731/watch"
  },
  {
    "season": 2,
    "number": "EP 01",
    "title": "Hidden Inventory",
    "image": "assets/ep1-s2.png",
    "alt": "Season 2 Episode 1 Thumbnail",
    "description": "Gojo Satoru and Geto Suguru are assigned a mission to escort the Star Plasma Vessel.",
    "url": "https://www.hotstar.com/in/shows/jujutsu-kaisen/1271461634/hidden-inventory-1/1271461742/watch"
  },
  {
    "season": 2,
    "number": "EP 02",
    "title": "Hidden Inventory 2",
    "image": "assets/ep2-s2.png",
    "alt": "Season 2 Episode 2 Thumbnail",
    "description": "Gojo and Geto protect Riko Amanai, the Star Plasma Vessel, from curse users and cultists.",
    "url": "https://www.hotstar.com/in/shows/jujutsu-kaisen/1271461634/hidden-inventory-2/1271461744/watch"
  },
  {
    "season": 2,
    "number": "EP 03",
    "title": "Hidden Inventory 3",
    "image": "assets/ep3-s2.png",
    "alt": "Season 2 Episode 3 Thumbnail",
    "description": "Amanai insists on rescuing her servant Kuroi, leading to a dangerous negotiation trap.",
    "url": "https://www.hotstar.com/in/shows/jujutsu-kaisen/1271461634/hidden-inventory-3/1271461745/watch"
  },
  {
    "season": 2,
    "number": "EP 04",
    "title": "Hidden Inventory 4",
    "image": "assets/ep4-s2.png",
    "alt": "Season 2 Episode 4 Thumbnail",
    "description": "Toji Fushiguro ambushes, kills Gojo, and battles Geto in rage.",
    "url": "https://www.hotstar.com/in/shows/jujutsu-kaisen/1271461634/hidden-inventory-4/1271461746/watch"
  },
  {
    "season": 2,
    "number": "EP 05",
    "title": "Premature Death",
    "image": "assets/ep5-s2.png",
    "alt": "Season 2 Episode 5 Thumbnail",
    "description": "Gojo awakens as the strongest, while Geto descends into darkness.",
    "url": "https://www.hotstar.com/in/shows/jujutsu-kaisen/1271461634/premature-death/1271461748/watch"
  },
  {
    "season": 2,
    "number": "EP 06",
    "title": "It's Like That",
    "image": "assets/ep6-s2.png",
    "alt": "Season 2 Episode 6 Thumbnail",
    "description": "In 2018, Kugisaki meets a woman who shockingly knows Itadori.",
    "url": "https://www.hotstar.com/in/shows/jujutsu-kaisen/1271461634/premature-death/1271461748/watch"
  },
  {
    "season": 2,
    "number": "EP 07",
    "title": "Evening Festival",
    "image": "assets/ep7-s2.png",
    "alt": "Season 2 Episode 7 Thumbnail",
    "description": "Mechamaru battles Mahito in his giant body, hoping to escape and warn Gojo.",
    "url": "https://www.hotstar.com/in/shows/jujutsu-kaisen/1271461634/evening-festival/1271461756/watch"
  },
  {
    "season": 2,
    "number": "EP 08",
    "title": "Shibuya Incident",
    "image": "assets/ep8-s2.png",
    "alt": "Season 2 Episode 8 Thumbnail",
    "description": "On October 31st, a veil traps civilians in Shibuya as Gojo confronts cursed spirits.",
    "url": "https://www.hotstar.com/in/shows/jujutsu-kaisen/1271461634/shibuya-incident/1271461757/watch"
  },
  {
    "season": 2,
    "number": "EP 09",
    "title": "Shibuya Incident - Gate, Open",
    "image": "assets/ep9-s2.png",
    "alt": "Season 2 Episode 9 Thumbnail",
    "description": "Gojo is sealed in the Prison Realm after being overwhelmed.",
    "url": "https://www.hotstar.com/in/shows/jujutsu-kaisen/1271461634/shibuya-incident-gate-open/1271461758/watch"
  },
  {
    "season": 2,
    "number": "EP 10",
    "title": "Pandemonium",
    "image": "assets/ep10-s2.png",
    "alt": "Season 2 Episode 10 Thumbnail",
    "description": "Itadori learns of Gojo’s sealing and races to alert sorcerers.",
    "url": "https://www.hotstar.com/in/shows/jujutsu-kaisen/1271461634/pandemonium/1271461759/watch"
  },
  {
    "season": 2,
    "number": "EP 11",
    "title": "Seance",
    "image": "assets/ep11-s2.png",
    "alt": "Season 2 Episode 11 Thumbnail",
    "description": "Itadori and Fushiguro team up to bring down the barrier keeping sorcerers out of Shibuya.",
    "url": "https://www.hotstar.com/in/shows/jujutsu-kaisen/1271461634/seance/1271461761/watch"
  },
  {
    "season": 2,
    "number": "EP 12",
    "title": "Blunt Knife",
    "image": "assets/ep12-s2.png",
    "alt": "Season 2 Episode 12 Thumbnail",
    "description": "Nanami encounters a brutal scene, while Nobara deals with a dangerous curse user.",
    "url": "https://www.hotstar.com/in/shows/jujutsu-kaisen/1271461634/dull-knife/1271461762/watch"
  },
  {
    "season": 2,
    "number": "EP 13",
    "title": "Red Scale",
    "image": "assets/ep13-s2.png",
    "alt": "Season 2 Episode 13 Thumbnail",
    "description": "Itadori enters Shibuya Station and faces Choso, leading to an intense showdown.",
    "url": "https://www.hotstar.com/in/shows/jujutsu-kaisen/1271461634/red-scale/1271461764/watch"
  },
  {
    "season": 2,
    "number": "EP 14",
    "title": "Fluctuations",
    "image": "assets/ep14-s2.png",
    "alt": "Season 2 Episode 14 Thumbnail",
    "description": "Mei Mei fights the Smallpox Deity curse, while Nanami, Naobito, and Maki face Dagon.",
    "url": "https://www.hotstar.com/in/shows/jujutsu-kaisen/1271461634/fluctuations/1271461766/watch"
  },
  {
    "season": 2,
    "number": "EP 15",
    "title": "Fluctuations, Part 2",
    "image": "assets/ep15-s2.png",
    "alt": "Season 2 Episode 15 Thumbnail",
    "description": "Toji Fushiguro crashes the domain battle, changing the tide of the fight completely.",
    "url": "https://www.hotstar.com/in/shows/jujutsu-kaisen/1271461634/fluctuations-part-2/1271461768/watch"
  },
  {
    "season": 2,
    "number": "EP 16",
    "title": "Thunderclap",
    "image": "assets/ep16-s2.png",
    "alt": "Season 2 Episode 16 Thumbnail",
    "description": "Sukuna wakes up after being fed multiple fingers and confronts Jogo in a fiery duel.",
    "url": "https://www.hotstar.com/in/shows/jujutsu-kaisen/1271461634/thunderclap/1271461769/watch"
  },
  {
    "season": 2,
    "number": "EP 17",
    "title": "Thunderclap, Part 2",
    "image": "assets/ep17-s2.png",
    "alt": "Season 2 Episode 17 Thumbnail",
    "description": "Megumi unleashes his ultimate shikigami Mahoraga, forcing Sukuna to intervene.",
    "url": "https://www.hotstar.com/in/shows/jujutsu-kaisen/1271461634/thunderclap-part-2/1271461770/watch"
  },
  {
    "season": 2,
    "number": "EP 18",
    "title": "Right and Wrong",
    "image": "assets/ep18-s2.png",
    "alt": "Season 2 Episode 18 Thumbnail",
    "description": "Yuji returns to reality amidst the devastation, while Nanami fights to his absolute limit.",
    "url": "https://www.hotstar.com/in/shows/jujutsu-kaisen/1271461634/right-or-wrong/1271461771/watch"
  },
  {
    "season": 2,
    "number": "EP 19",
    "title": "Right and Wrong, Part 2",
    "image": "assets/ep19-s2.png",
    "alt": "Season 2 Episode 19 Thumbnail",
    "description": "Nobara Kugisaki takes on Mahito's double while Yuji battles the main body.",
    "url": "https://www.hotstar.com/in/shows/jujutsu-kaisen/1271461634/right-or-wrong-part-2/1271461772/watch"
  },
  {
    "season": 2,
    "number": "EP 20",
    "title": "Right and Wrong, Part 3",
    "image": "assets/ep20-s2.png",
    "alt": "Season 2 Episode 20 Thumbnail",
    "description": "Todo arrives to lift Yuji out of despair as they team up against Mahito.",
    "url": "https://www.hotstar.com/in/shows/jujutsu-kaisen/1271461634/right-and-wrong-part-3/1271461773/watch"
  },
  {
    "season": 2,
    "number": "EP 21",
    "title": "Metamorphosis",
    "image": "assets/ep21-s2.png",
    "alt": "Season 2 Episode 21 Thumbnail",
    "description": "Mahito achieves his ultimate form, pushing the battle to its final climax.",
    "url": "https://www.hotstar.com/in/shows/jujutsu-kaisen/1271461634/metamorphosis/1271461774/watch"
  },
  {
    "season": 2,
    "number": "EP 22",
    "title": "Metamorphosis, Part 2",
    "image": "assets/ep22-s2.png",
    "alt": "Season 2 Episode 22 Thumbnail",
    "description": "Geto steps in to absorb Mahito, while the remaining sorcerers rally to stop him.",
    "url": "https://www.hotstar.com/in/shows/jujutsu-kaisen/1271461634/metamorphosis-part-2/1271461781/watch"
  },
  {
    "season": 2,
    "number": "EP 23",
    "title": "Shibuya Incident - Closure",
    "image": "assets/ep23-s2.png",
    "alt": "Season 2 Episode 23 Thumbnail",
    "description": "The incident ends with Tokyo in ruins, new execution orders, and a dark future ahead.",
    "url": "https://www.hotstar.com/in/shows/jujutsu-kaisen/1271461634/shibuya-incident-gate-close/1271461783/watch"
  }
];

function createEpisodeCard(episode) {
  const card = document.createElement("div");
  card.className = "episode-card";

  const link = document.createElement("a");
  link.href = episode.url;
  link.className = "card-link";

  const thumbnail = document.createElement("div");
  thumbnail.className = "episode-thumbnail";

  const image = document.createElement("img");
  image.src = episode.image;
  image.alt = episode.alt;

  const episodeNumber = document.createElement("span");
  episodeNumber.className = "ep-number";
  episodeNumber.textContent = episode.number;

  thumbnail.append(image, episodeNumber);

  const info = document.createElement("div");
  info.className = "episode-info";

  const title = document.createElement("h3");
  title.textContent = episode.title;

  const description = document.createElement("p");
  description.textContent = episode.description;

  info.append(title, description);
  link.append(thumbnail, info);
  card.append(link);

  return card;
}

function renderEpisodes() {
  episodes.forEach((episode) => {
    const container = document.getElementById(
      `season-${episode.season}-episodes`
    );

    if (!container) {
      console.warn(`Missing episode container for season ${episode.season}.`);
      return;
    }

    container.appendChild(createEpisodeCard(episode));
  });
}

renderEpisodes();
