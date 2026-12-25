/* Site settings, edit text here */
window.SITE = {

  tabTitle: "xCh4rL0ttEx",

  name: "xCh4rL0ttEx",
  tagline: ["MCBE Script Developer", "CEO of Sentinel Systems", "Gamer girl", "Alt girl"],
  /* highlighted tagline item (0 = first, -1 = none) */
  taglineHighlight: 1,

  avatarUrl: "https://ik.imagekit.io/sentineldb/mcbe-media/xCh4rL0ttExs_PfP.png?updatedAt=1793220764295",

  /* background music, opened from the Music button */
  music: {
    /* songs play in this order */
    tracks: [
      {
        title: "Still - You'll Never Get to Heaven",
        url: "https://ik.imagekit.io/sentineldb/audio-media/Still%20-%20You'll%20Never%20Get%20to%20Heaven.mp3?updatedAt=1797371159766",
        cover: "images/still-cover.jpg"
      },
      {
        title: "Raingen - Get Away (Slowed)",
        url: "https://ik.imagekit.io/sentineldb/audio-media/Raingen%20-%20Get%20Away%20(Slowed).mp3?updatedAt=1797391859783",
        cover: "images/get-away-cover.jpg"
      },
      {
        title: "Alice In Chains - Nutshell",
        url: "https://ik.imagekit.io/sentineldb/audio-media/Alice%20In%20Chains%20-%20Nutshell.mp3?updatedAt=1797443998568",
        cover: "images/nutshell-cover.jpg"
      },
      {
        title: "LÖVI - Intertwined",
        url: "https://ik.imagekit.io/sentineldb/audio-media/L%C3%96VI%20-%20Intertwined.mp3?updatedAt=1797459634927",
        cover: "images/intertwined-cover.jpg"
      }
    ],
    volume: 0.4,
    loop: true,
    autoplay: true
  },

  discordCopy: "xcharl0ttex",
  discordUrl: "https://discord.com/users/1301679891724501004",
  /* used for live Discord status (Lanyard), join discord.gg/lanyard to turn it on */
  discordId: "1301679891724501004",

  /* links, an empty url shows as coming soon */
  links: [
    { label: "Discord Profile",           url: "https://discord.com/users/1301679891724501004", info: "The quickest way to reach me" },
    { label: "Sentinel-Database", url: "https://sentinel-database.org/", info: "The site I co-own and run" },
    { label: "GitHub Profile",            url: "https://github.com/xCh4rL0ttEx", info: "All my code and projects" }
  ],

  /* weekly schedule for the status, days are 0 Sun to 6 Sat, missing days are days off */
  schedule: {
    work: {
      1: ["08:00", "18:00"],
      2: ["08:00", "18:00"],
      3: ["08:00", "16:00"],
      4: ["08:00", "18:00"],
      5: ["08:00", "18:00"],
      6: ["08:00", "14:00"]
    },
    wakeBeforeWork: 60,
    wakeDayOff: "10:00",
    windDown: "02:00",
    sleep: "02:27"
  },

  /* holidays off work, for the status (England bank holidays and the big days)
     monday 1 is the first Monday of the month, -1 is the last, easter is days from Easter Sunday
     bank: true also gives the next free weekday off when it lands on a weekend
     one-off days can be added like { name: "Extra bank holiday", date: "2027-06-04" } */
  holidays: [
    { name: "New Year’s Day",         month: 1,  day: 1, bank: true, lines: [
      "Happy New Year, I’m not moving today",
      "New year, same sleep schedule",
      "Off work, recovering from midnight"
    ]},
    { name: "Good Friday",            easter: -2 },
    { name: "Easter Sunday",          easter: 0 },
    { name: "Easter Monday",          easter: 1 },
    { name: "May Day bank holiday",   month: 5,  monday: 1 },
    { name: "Spring bank holiday",    month: 5,  monday: -1 },
    { name: "Summer bank holiday",    month: 8,  monday: -1 },
    { name: "Christmas Eve",          month: 12, day: 24, lines: [
      "Off work, it’s Christmas Eve",
      "Wrapping presents at the last minute",
      "No work today, don’t ask me about it"
    ]},
    { name: "Christmas Day",          month: 12, day: 25, bank: true, lines: [
      "Merry Christmas, I’m off work",
      "Too much food, zero regrets",
      "Off for Christmas, probably still coding",
      "Christmas Day, replies will be slow"
    ]},
    { name: "Boxing Day",             month: 12, day: 26, bank: true, lines: [
      "Off work, living on leftovers",
      "Boxing Day, not leaving the house",
      "Off for Boxing Day, gaming most of it"
    ]},
    { name: "New Year’s Eve",         month: 12, day: 31, lines: [
      "Off work, seeing the year out",
      "Last commits of the year",
      "New Year’s Eve, staying up late for once (lie)"
    ]}
  ],

  /* status lines for each part of the day */
  nowStates: {
    waking: { label: "Waking up", lines: [
      "Just woken up, don’t talk to me yet",
      "Running on about four hours of sleep",
      "Energy drink number one",
      "Eyeliner first, everything else later",
      "Getting ready for work"
    ]},
    work: { label: "At work", lines: [
      "At work, replies will be slow",
      "Clocked in, Discord on mute",
      "Busy at Excalibur-Enterprises",
      "Working, I’ll check messages on my break",
      "Counting down to home time"
    ]},
    free: { label: "Home", lines: [
      "Online, probably coding something",
      "Watching Discord DMs and server chats",
      "Back on the scripts",
      "Gaming, single player obviously",
      "Listening to some ethereal tunes",
      "Trying to touch grass (not really)"
    ]},
    dayoff: { label: "Day off", lines: [
      "Day off, doing absolutely nothing",
      "Day off, so probably coding anyway",
      "Out in the WRX",
      "Gaming most of the day",
      "Finally catching up on Discord"
    ]},
    /* used on holidays without their own lines, the label is the holiday's name */
    holiday: { label: "Holiday", lines: [
      "Off work, it’s a holiday",
      "Holiday, so no alarm today",
      "Off today, probably coding anyway",
      "No work today, gaming instead"
    ]},
    late: { label: "Still up", lines: [
      "Still up, obviously",
      "Insomnia says hi",
      "Midnight scripting session",
      "Headphones on, lights off",
      "One more fix and then bed (lie)"
    ]},
    winding: { label: "Should be asleep", lines: [
      "Trying to sleep",
      "Lying in bed scrolling",
      "Brain won’t switch off",
      "Meant to be asleep by now"
    ]},
    sleeping: { label: "Asleep", lines: [
      "Asleep, finally",
      "Asleep (for once)",
      "Getting what little sleep I get"
    ]},
    /* used instead of Asleep while Discord is online, idle or do not disturb */
    awakeAtNight: { label: "Still awake", lines: [
      "Supposed to be asleep, clearly not",
      "Can’t sleep, so I’m on Discord",
      "Sleep schedule? Never heard of it",
      "Still up, send help (or energy drinks)"
    ]}
  },

  statusSeconds: 15,

  /* copy protection, add your domain to allowedHosts (e.g. "mysite.com") to block copies hosted elsewhere, leave empty to turn that part off */
  protect: {
    blockShortcuts: true,
    blockCopy: true,
    allowedHosts: ["xcharlottex.info", "xch4rl0ttex.github.io"]
  },

  timeZone: "Europe/London",

  /* countdown on the Home page, hidden until an event is this many days away */
  countdown: {
    showWithin: 60,
    events: [
      { name: "Christmas", month: 12, day: 25, message: "Merry Christmas" },
      { name: "New Year",  month: 1,  day: 1,  message: "Happy New Year" }
    ]
  },

  /* Christmas decorations around the avatar, shown between these dates */
  decorations: {
    enabled: true,
    from: { month: 12, day: 1 },
    to:   { month: 1,  day: 6 }
  },

  weather: {
    city: "Sheffield",
    lat: 53.383,
    lon: -1.4659,
    units: "celsius",
    cacheMinutes: 30
  },

  labels: {
    copied: "Discord username copied",
    failed: "Couldn’t copy, press Ctrl+C",
    blocked: "Sorry, that’s turned off on this site"
  },

  sections: {
    about:    { title: "About", icon: "user",            sub: "Who I am, what I make and what I do when I’m not making it." },
    games:    { title: "Games", icon: "game-controller",            sub: "What I play, and what really happens when I do." },
    projects: { title: "Projects", icon: "code",         sub: "Things I’ve made in my own time, mostly for Minecraft." },
    vehicle:  { title: "My Vehicle", icon: "car-profile",       sub: "" },
    setup:    { title: "My Setup", icon: "desktop-tower",         sub: "" },
    neuro:    { title: "Neurodivergence", icon: "brain",  sub: "" },
    past:     { title: "Past Life", icon: "clock-counter-clockwise",        sub: "" },
    privacy:  { title: "Privacy Policy", icon: "lock-key",   sub: "" },
    terms:    { title: "Terms of Use", icon: "file-text",     sub: "" }
  },

  /* the line on Home */
  about: [
    "Hey, I’m xCh4rL0ttEx. An MCBE script developer, CEO of Sentinel Systems and a gamer girl with black eyeliner, big headphones and an energy drink never far away, usually with one song stuck on repeat."
  ],

  /* About page */
  aboutPage: {
    lead: "Software developer by day. In my own time I write scripts for Minecraft Bedrock, make plugins for Java servers, and build tools that keep both a bit safer.",
    cards: [
      { h: "What I build for fun", icon: "hammer", p: "All of this is a hobby. I’m the founder and CEO of Sentinel Systems, and I co-own and run Sentinel-Database with a small team of devs. It logs, verifies and archives player behaviour across servers, so repeat offenders can’t just hop to the next one. Around that I make Script API systems, add-ons and Paper plugins." },
      { h: "Where I work", icon: "briefcase", p: "I’m a Senior Software Developer at Excalibur-Enterprises. It’s my full-time job, and the place that gave me a chance when nobody else would." },
      { h: "How I’m wired", icon: "brain", p: "I’m AuDHD, so when something grabs me it really grabs me. Right now that’s code, a fully rebuilt 2007 WRX on E85, and the same few songs on loop.", link: "More about that", url: "#neuro" },
      { h: "When I switch off", icon: "game-controller", p: "If I’m not coding, I’m gaming. Single player only. I’m not really into multiplayer, to be honest with you all.", link: "What I play", url: "#games" }
    ]
  },

  /* quick facts */
  facts: [
    { label: "Based in", icon: "map-pin",    value: "Sheffield, UK" },
    { label: "Job", icon: "briefcase",         value: "Senior Software Developer" },
    { label: "Works at", icon: "buildings",    value: "Excalibur-Enterprises" },
    { label: "Hobbies", icon: "heart",     value: "Sentinel-Database and code" },
    { label: "Drives", icon: "car-profile",      value: "2007 Subaru Impreza WRX" },
    { label: "Fuelled by", icon: "lightning",  value: "Energy drinks" },
    { label: "Games", icon: "game-controller",       value: "Single player mostly" },
    { label: "Brain", icon: "brain",       value: "Full AuDHD" }
  ],

  games: [
    { name: "Minecraft Bedrock", icon: "game-minecraft",     tag: "Sandbox",  year: "2011", by: "Mojang Studios",
      about: "Open world sandbox about building, mining and surviving in a world made of blocks.",
      desc: "Six farms started, none finished, energy drink empty, sun’s up, build’s still “almost done.”" },
    { name: "Fallout 4", icon: "game-fallout",     tag: "RPG",      year: "2015", by: "Bethesda Game Studios",
      about: "Post-apocalyptic RPG set in the ruins of Boston, with settlement building and crafting.",
      desc: "Went to do the main quest, got distracted by a lamp, rebuilt the whole settlement instead. Quest log still empty." },
    { name: "Skyrim", icon: "game-skyrim",        tag: "RPG",      year: "2011", by: "Bethesda Game Studios",
      about: "Open world fantasy RPG in the frozen province of Skyrim, full of dragons, guilds and dungeons.",
      desc: "Made a new character to actually do the main quest, picked flowers for four hours, abandoned it, made another one." },
    { name: "Mirror’s Edge Catalyst", icon: "game-mirrors-edge", tag: "Parkour",  year: "2016", by: "DICE",
      about: "Open world parkour game, free-running across the glass towers of the City of Glass as Faith.",
      desc: "Tabbed out mid-run, forgot the route, restarted twice, then couldn’t decide if it was a speedrun or just vibes." },
    { name: "Dying Light 2", icon: "game-dying-light",   tag: "Survival", year: "2022", by: "Techland",
      about: "Open world zombie survival with parkour across a decaying city, where the nights turn deadly.",
      desc: "Tabbed out during a night run, came back to a volatile on her face, screamed, headphones still on, doing it again." },
    { name: "The Witcher 3", icon: "game-witcher",   tag: "RPG",      year: "2015", by: "CD Projekt Red",
      about: "Open world dark fantasy RPG following Geralt of Rivia, monster hunter, on the hunt for Ciri.",
      desc: "Came for Gwent, forgot there was a plot, forty side quests open, romanced everyone, still hasn’t met Ciri." },
    { name: "Dungeon Defenders", icon: "game-dungeon-defenders", tag: "Tower defence", year: "2011", by: "Trendy Entertainment",
      about: "Tower defence mixed with an action RPG. Build your defences, then fight off the waves yourself.",
      desc: "Made for four players, played entirely alone. Spent an hour sorting loot, forgot to build anything, the crystal’s on fire." },
    { name: "Vholume", icon: "game-vholume", tag: "Parkour", year: "2026", by: "Nathan Grange, Léonard Lemaitre & Niels Tiercelin",
      about: "First-person parkour through a grim concrete city, where bureaucracy gets in the way of everything.",
      desc: "Said one quick run, missed the same wall run thirty times, blamed the wall. It’s 3am and she’s half a second off gold." },
    { name: "Metro Exodus", icon: "game-metro", tag: "Shooter", year: "2019", by: "4A Games",
      about: "Post-apocalyptic shooter that leaves the Moscow Metro behind and crosses Russia by train.",
      desc: "Stopped to admire the view, ran out of filters, then hid from one spider for twenty minutes with a flat torch." }
  ],

  projects: [
    { name: "Sentinel-Database", icon: "database", badge: "Live service", lang: "MCBE / Web", wide: true,
      desc: "An automated Minecraft behaviour reporting and archival system. It logs, verifies and archives player behaviour across servers, tracks repeat offenders and shares intelligence with partner security networks. Owned and operated by Sentinel Systems and run with a small team of devs.",
      /* features */
      features: [
        { title: "Reporting", icon: "file-text", items: ["Minecraft reports", "Discord reports", "Report archives", "Evidence media"] },
        { title: "Tracking", icon: "crosshair",  items: ["Hacker stats", "Flagged players", "Escalations", "Suspicious keywords"] },
        { title: "Lookups", icon: "magnifying-glass",   items: ["XUID", "Minecraft UUID", "Discord ID"] },
        { title: "Sharing", icon: "share-network",   items: ["Partner networks", "Shared reports", "Shared news"] }
      ] },
    { name: "Sentinel-Anticheat", icon: "shield-check", badge: "Anti-cheat", lang: "Java / Kotlin", desc: "An anti-cheat plugin for Minecraft Java servers running Paper, with 34 checks including reach, fly, killaura, timer, scaffold and x-ray. It connects to Sentinel-Database by itself, reporting cheaters it bans and blocking known ones from joining. Lag compensation, Bedrock player support through Geyser, layered anti-xray, setbacks, first-person replays, a staff menu and Discord alerts.", url: "https://github.com/xCh4rL0ttEx/Sentinel-Anticheat", button: "See it on GitHub" },
    { name: "Player List HUD", icon: "list-bullets", badge: "Plugin", lang: "Java", desc: "A plugin for Minecraft Java servers running Paper. It tidies up the Tab list with ranks, ping and a player count, and adds a /players menu with heads, pages and search. Players don’t need to install anything.", url: "https://github.com/xCh4rL0ttEx/Player-List-HUD", button: "See it on GitHub" },
    { name: "Player Bounties", icon: "crosshair", badge: "Plugin", lang: "Kotlin / Java", desc: "A plugin for Minecraft Java servers running Paper that lets players put money on each other’s heads. Bounties stack up, a board shows everyone who’s wanted, and whoever gets the kill gets paid. Alts can’t farm them.", url: "https://github.com/xCh4rL0ttEx/Player-Bounties", button: "See it on GitHub" },
    { name: "Player Economy", icon: "coins", badge: "Plugin", lang: "Java / Kotlin", desc: "Gives every player on a Paper server a balance, made to go with Player Bounties. /balance, /pay, a /baltop leaderboard and admin tools, and it works with any plugin that uses Vault for money.", url: "https://github.com/xCh4rL0ttEx/Player-Economy", button: "See it on GitHub" },
    { name: "Player Keystrokes", icon: "keyboard", badge: "Plugin & mod", lang: "Java / Kotlin", desc: "Shows every key and click a player presses, with clicks per second. A Paper plugin for servers (action bar, boss bar or sidebar) and a Fabric mod for players, with colours, see-through, size and position all customisable.", url: "https://github.com/xCh4rL0ttEx/Player-Keystrokes", button: "See it on GitHub" },
    { name: "Player Homes", icon: "house", badge: "Plugin", lang: "Kotlin / Java", desc: "Lets players on a Paper server save homes and teleport back to them. /sethome, /home and a /homes menu with icons for each world, a short wait that cancels if you move or get hit, home limits by permission, and optional costs through Vault.", url: "https://github.com/xCh4rL0ttEx/Player-Homes", button: "See it on GitHub" },
    { name: "Player Jobs", icon: "hammer", badge: "Plugin", lang: "Kotlin / Java", desc: "Pays players on a Paper server for their work. Six jobs, Miner, Woodcutter, Farmer, Digger, Hunter and Fisher, each with levels that raise the pay. Placed blocks and spawner mobs don’t pay, so it can’t be farmed. Pays through Vault.", url: "https://github.com/xCh4rL0ttEx/Player-Jobs", button: "See it on GitHub" },
    { name: "Player Shops", icon: "storefront", badge: "Plugin", lang: "Kotlin / Java", desc: "Chest shops for Paper servers. Put a [Shop] sign on a chest or barrel, pick what it sells or buys and the price in a menu, and other players trade with a right-click. Shops are locked to their owner, and admin shops never run out. Uses Vault for money.", url: "https://github.com/xCh4rL0ttEx/Player-Shops", button: "See it on GitHub" },
    { name: "Player Chat", icon: "chats-circle", badge: "Plugin", lang: "Kotlin / Java", desc: "Chat for Paper servers with ranks, @mentions that ping, /msg and /reply, ignoring players and [item] to show off what you’re holding. A word filter and anti-spam keep it clean, and staff can clear or lock chat and read private messages.", url: "https://github.com/xCh4rL0ttEx/Player-Chat", button: "See it on GitHub" },
    { name: "Player Kits", icon: "gift", badge: "Plugin", lang: "Kotlin / Java", desc: "Kits from a menu on Paper servers, with cooldowns, one-time kits, VIP kits and a starter kit for new players. Staff make kits in game from their own inventory and change the items in a chest. Kits can cost money through Vault.", url: "https://github.com/xCh4rL0ttEx/Player-Kits", button: "See it on GitHub" },
    { name: "Player Graves", icon: "tombstone", badge: "Plugin", lang: "Kotlin / Java", desc: "Keeps your things safe when you die on a Paper server. Your items and XP go into a grave with your head on it, locked to you for 5 minutes and gone after 30. A compass points you back to it, and /graves shows where it is and how long is left.", url: "https://github.com/xCh4rL0ttEx/Player-Graves", button: "See it on GitHub" },
    { name: "Player Map", icon: "map-trifold", badge: "Plugin & mod", lang: "Kotlin / Java", desc: "A minimap for the corner of your screen, showing the land around you, other players, caves, and mobs as little pictures of their faces. The Fabric mod draws the map, and the Paper plugin lets servers choose what it can show.", url: "https://github.com/xCh4rL0ttEx/Player-Map", button: "See it on GitHub" },
    { name: "One in a Binary", icon: "binary", wide: true, badge: "Web game", lang: "TypeScript / Rust / Ruby", desc: "A daily coding trivia game where the rarest answer wins. Seven prompts like “Name a Git command”, 25 seconds each, and the more obscure your answer, the more points it scores. Each prompt hides one answer worth the full 100.", url: "https://xcharlottex.info/1inabinary/", button: "Play One in a Binary" }
  ],

  /* icons for skills and links, from images/icons. Raise the version after changing one */
  iconsVersion: 5,
  icons: { "Python": "python", "Lua": "lua", "Ruby": "ruby", "JavaScript": "javascript", "Kotlin": "kotlin", "C#": "csharp", "Swift": "swift", "TypeScript": "typescript", "Java": "java", "C": "c", "C++": "cpp", "Rust": "rust",
    "Script API": "script-api", "Behaviour packs": "behaviour-packs", "Resource packs": "resource-packs", "JSON UI": "json-ui", "Custom entities & items": "custom-entities", "Moderation tools": "moderation-tools",
    "HTML": "html", "CSS": "css", "REST APIs": "rest-apis", "Discord webhooks": "discord",
    "Git & GitHub": "github", "VS Code": "vs-code", "Bedrock Dedicated Server": "server",
    "Car building": "car", "Engine & turbo upgrades": "turbo", "Gaming": "gamepad", "Music on repeat": "headphones",
    "Discord Profile": "discord", "Sentinel-Database": "database", "GitHub Profile": "github" },

  /* skills, info is the line under the name, a percent shows a progress bar, cols is how many fit in a row */
  skills: [
    { title: "Languages", note: "From the ones I find easiest to the hardest, with the one I’m still learning at the end", cols: 4, items: [
      { name: "Python", info: "Quick scripts, like the one that draws the badges on my GitHub" },
      { name: "Lua", info: "Small, simple and all over game modding" },
      { name: "Ruby", info: "Handy little tools, like the ones behind One in a Binary" },
      { name: "JavaScript", info: "Bedrock scripts, and most of what moves on this site" },
      { name: "Kotlin", info: "My Paper plugins, side by side with Java" },
      { name: "C#", info: "Microsoft’s one, big in Unity games and Windows apps" },
      { name: "Swift", info: "Apple’s one, for iPhone and Mac apps" },
      { name: "TypeScript", info: "JavaScript that tells you off before it breaks" },
      { name: "Java", info: "Sentinel-Anticheat and the rest of my server plugins" },
      { name: "C", info: "No safety net, just you and the memory" },
      { name: "C++", info: "C with a lot more on top, and the hardest of the lot" },
      { name: "Rust", percent: 67, info: "Still learning. It checks the prompts for One in a Binary" }
    ] },
    { title: "Minecraft Bedrock", note: "The main thing I write for, and where most of my scripts end up", cols: 3, items: [
      { name: "Script API", info: "JavaScript that runs inside the world, for commands, menus and whole systems" },
      { name: "Behaviour packs", info: "How mobs, items and blocks act in the game" },
      { name: "Resource packs", info: "How it all looks and sounds, from textures to models" },
      { name: "JSON UI", info: "Custom screens and menus, one stubborn JSON file at a time" },
      { name: "Custom entities & items", info: "New mobs and gear the game never came with" },
      { name: "Moderation tools", info: "Helping staff spot cheaters and deal with them quickly" }
    ] },
    { title: "Web", note: "For the sites and tools around the game", cols: 3, items: [
      { name: "HTML", info: "The bones of every page, this one included" },
      { name: "CSS", info: "The purple, the glass and the double borders" },
      { name: "JavaScript", info: "The live status, the music player and the page switching" },
      { name: "REST APIs", info: "Getting sites, servers and databases talking to each other" },
      { name: "Discord webhooks", info: "Sending alerts straight into a channel as they happen" }
    ] },
    { title: "Tools", note: "What I use to make it all", cols: 3, items: [
      { name: "Git & GitHub", info: "Where all my hobby projects live, and every mistake I’ve undone" },
      { name: "VS Code", info: "Where the code gets written, usually far too late at night" },
      { name: "Bedrock Dedicated Server", info: "For testing things before they get anywhere near real players" }
    ] },
    { title: "Off the keyboard", note: "Where I am when I’m not writing code", cols: 4, items: [
      { name: "Car building", info: "A 2007 WRX I bought stock, then rebuilt from the engine up" },
      { name: "Engine & turbo upgrades", info: "Forged internals, a Garrett G35-900 and a proper E85 tune" },
      { name: "Gaming", info: "Single player only, with forty side quests open and no plan" },
      { name: "Music on repeat", info: "Big headphones and the same few songs until I’m sick of them" }
    ] }
  ],

  vehicle: {
    heading: "2007 Subaru Impreza WRX",
    subtitle: "Gunmetal Silver • E85 • Built, Not bought",
    /* the 3D car: picture shows first and if 3D can't load, turn is where it starts in degrees, credit has to stay for the licence */
    model: { src: "images/car/wrx-sti.glb?v=850e7f58", picture: "images/car/wrx-sti.webp?v=48dc2ec5", alt: "Gunmetal silver Subaru Impreza WRX", hint: "Drag to turn it around", turn: 240,
      credit: { name: "XxS0Ph1e4xX", url: "https://discord.com/users/1198137457351331930", licence: "CC by 4.0", licenceUrl: "https://creativecommons.org/licenses/by/4.0/", note: "Repainted with new Plates" } },
    /* photos: { src: "url", alt: "text" } */
    power: "", torque: "",
    photos: [],
    stats: [
      { label: "Fuel", icon: "gas-can",    value: "E85" },
      { label: "Turbo", icon: "fan",   value: "Garrett G35-900" },
      { label: "ECU", icon: "cpu",     value: "Haltech" },
      { label: "Gearbox", icon: "gear-six", value: "STI 6-speed" },
      { label: "Brakes", icon: "disc",  value: "STI Brembo" },
      { label: "Tune", icon: "gauge",    value: "Pro dyno" }
    ],
    blurb: "Bought it stock, then did what any sensible person with ADHD and a bank card does and rebuilt the entire thing. It’s loud, it’s on E85, it’s on a Haltech, and it makes a noise that genuinely scares small dogs. I love it.",
    groups: [
      { title: "Engine Internals", icon: "engine", items: ["Forged Manley pistons and rods", "ARP head studs", "Ferrea valve springs"] },
      { title: "Cooling & Lubrication", icon: "thermometer-cold", items: ["Oil cooler and baffled sump", "Bigger radiator"] },
      { title: "Turbo & Intake", icon: "fan", items: ["Garrett G35-900 turbo", "Tial external wastegate", "Aftermarket exhaust manifold", "Process West front-mount intercooler", "Upgraded intake manifold"] },
      { title: "Exhaust", icon: "wind", items: ["3\" to 3.5\" turbo-back exhaust", "Turbo-back means everything after the turbo is replaced: downpipe, mid pipe and back box", "Much wider than the standard pipes, so the G35-900 can breathe", "Less back pressure, so the turbo spools up quicker", "Also the reason small dogs are scared of it"] },
      { title: "Fuel & Electronics", icon: "circuitry", items: ["E85 fuel", "Injector Dynamics 2000cc+ injectors", "Twin Walbro fuel pumps", "Upgraded fuel rails and lines", "Haltech standalone ECU", "Professional dyno tune"] },
      { title: "Drivetrain", icon: "gear", items: ["STI 6-speed gearbox", "ACT heavy-duty clutch and flywheel", "Upgraded axles", "Cusco LSDs (front and rear)"] },
      { title: "Brakes & Suspension", icon: "disc", items: ["STI Brembo big brake kit", "Coilovers"] },
      { title: "Wheels & Tyres", icon: "tire", items: ["Wide wheels and tyres"] },
      { title: "Paint Job", icon: "paint-roller", items: ["Gunmetal Silver paint", "Hydrophobic coating to keep off water and dirt marks", "Ceramic glazing for scratch resistance"] }
    ]
  },

  setup: {
    heading: "My PC",
    subtitle: "Linux Mint • Ryzen 9 • RTX 4070 Ti SUPER",
    stats: [
      { label: "CPU", icon: "cpu",     value: "Ryzen 9 5900X" },
      { label: "GPU", icon: "graphics-card",     value: "RTX 4070 Ti SUPER" },
      { label: "RAM", icon: "memory",     value: "32 GB DDR4" },
      { label: "Storage", icon: "hard-drives", value: "9 TB NVMe" },
      { label: "OS", icon: "linux-logo",      value: "Linux Mint" }
    ],
    blurb: "The machine where all the scripts, plugins, websites and late nights happen.",
    groups: [
      { title: "Processor & Cooling", icon: "cpu", items: ["AMD Ryzen 9 5900X (12 cores, AM4)", "Arctic Liquid Freezer III 360 (360 mm AIO)"] },
      { title: "Graphics", icon: "graphics-card", items: ["MSI GAMING X SLIM RTX 4070 Ti SUPER 16 GB"] },
      { title: "Memory", icon: "memory", items: ["32 GB (2 x 16 GB) DDR4-3600 CL16"] },
      { title: "Storage", icon: "hard-drives", items: ["MSI SPATIUM M482 1 TB PCIe 4.0 NVMe (main)", "2 x MSI SPATIUM M461 4 TB PCIe 4.0 NVMe"] },
      { title: "Motherboard & Power", icon: "circuitry", items: ["B550 ATX motherboard (3 M.2 slots)", "MSI A750GL PCIE5 750 W 80+ Gold"] },
      { title: "Case & OS", icon: "desktop-tower", items: ["MSI MPG Sekira 100P ATX mid tower", "Linux Mint (Cinnamon edition)"] }
    ]
  },

  /* privacy and terms, lines starting with "- " become bullet points */
  legalUpdated: "16 December 2026",
  privacy: [
    { h: "The short version", p: [
      "This is a personal website. There are no accounts, no sign-ups, no adverts, no analytics and no tracking cookies. The only time I receive anything about you is if you choose to message me."
    ]},
    { h: "What gets saved on your device", p: [
      "A few small settings are saved in your own browser (local storage) so the site remembers them next time. They never leave your device and I can’t see them:",
      "- A copy of the Sheffield weather, kept for a short time so the weather tile loads faster",
      "- Whether the background music is on or off, and its volume",
      "You can clear these at any time by clearing this site’s data in your browser settings."
    ]},
    { h: "Other services the site loads from", p: [
      "To work, your browser fetches a few things from other companies. Like any website, they receive your IP address and basic browser details when that happens, and they handle it under their own privacy policies:",
      "- Google Fonts, for the fonts",
      "- ImageKit, which hosts the profile picture, icons and music",
      "- Open-Meteo, or MET Norway as a backup, for the Sheffield weather (only Sheffield is looked up, never your location)",
      "- Lanyard, which shows my live Discord status",
      "- GitHub Pages, which hosts this site",
      "Links to Discord, Sentinel-Database and other sites take you to those sites, and their own policies apply there."
    ]},
    { h: "Your rights", p: [
      "Apart from messages you choose to send me, I don’t collect or store any personal information about visitors. You can ask for a message you’ve sent to be deleted at any time. If you have any questions about privacy, message me on Discord."
    ]},
    { h: "Changes", p: [
      "If anything here changes, this page will be updated and the date at the top will change with it."
    ]}
  ],
  terms: [
    { h: "Using this site", p: [
      "This is my personal website. By using it you agree to these terms. If you don’t agree, please don’t use the site."
    ]},
    { h: "My content", p: [
      "The writing, layout and images on this site are mine unless stated otherwise. Music, cover art and game names belong to their owners. You’re welcome to link to any page, but please don’t copy, reupload or pass off my content, profile picture or projects as your own without asking first."
    ]},
    { h: "Projects and other sites", p: [
      "Sentinel-Database, Sentinel Systems and any other projects linked from here have their own rules and terms, which apply when you use them. I’m not responsible for the content or availability of external sites."
    ]},
    { h: "No guarantees", p: [
      "The site is provided as it is. I try to keep everything accurate and working, but the time, weather, Discord status and other details may sometimes be wrong, late or unavailable."
    ]},
    { h: "Changes", p: [
      "I may update these terms now and then. The date at the top shows when they last changed. Questions? Message me on Discord."
    ]}
  ],

  /* neurodivergence page */
  neuro: {
    sub: "Autism and ADHD sharing one head, and what that actually looks like day to day.",
    stats: [
      { label: "Brain", icon: "brain",      value: "AuDHD" },
      { label: "Focus", icon: "target",      value: "All or nothing" },
      { label: "Attachment", icon: "magnet", value: "0 or 100" },
      { label: "Bad days", icon: "cloud-rain",   value: "Can last weeks" }
    ],
    lead: "I’m AuDHD, autism and ADHD, sharing the same head and constantly arguing about it.",
    chapters: [
      { h: "Hyperfixations", icon: "lightning", p: [
        "The hyperfixations are the loudest part. When something grabs me it grabs me fully, and suddenly it’s four in the morning and I’ve rebuilt the same script six times and it’s still not right."
      ], chips: ["Code", "The WRX", "Same songs on loop", "Big headphones", "Energy drinks"] },
      { h: "People", icon: "users-three", p: [
        "The hardest part isn’t the hyperfocus, though. It’s people. When I talk to someone and I click with them, I latch on. It’s not a conscious thing, it just happens.",
        "We talk every day for weeks, months, and they become part of the routine. A person I check in with. A constant."
      ]},
      { h: "The silence", icon: "chat-circle-slash", p: [
        "And then one day they don’t reply. Then a few days pass. Then weeks. No argument, no explanation, just silence.",
        "That’s the part that breaks me. I don’t get a reason, so my brain writes a hundred of them, and none of them are kind."
      ]},
      { h: "The spiral", icon: "spiral", p: [
        "I spiral. Every time. It doesn’t matter how many times it’s happened before, the same drop happens, into the same pit.",
        "I lose interest in everything, I go quiet, I stop eating properly, and I convince myself I did something wrong that I can’t remember doing. It can take weeks to come back out of it."
      ]}
    ],
    quote: "Attachment is either zero or one hundred for me and there is no in-between.",
    closing: { h: "What I want you to know", icon: "hand-heart", p: [
      "I don’t do it on purpose. I’m not clingy because I’m needy, I’m clingy because attachment is either zero or one hundred for me.",
      "If you become a person I trust, you become a permanent fixture. So when a fixture disappears without a word, it doesn’t just sting. It destabilises me."
    ]},
    tips: { h: "If I’ve latched on to you", icon: "info", items: [
      "It’s not on purpose, it just happens",
      "If you need space, tell me. A reason I can handle",
      "It’s the silence with no explanation that hurts"
    ]}
  },

  /* past life page, shown as a timeline */
  past: {
    sub: "Where I came from, what I did, and how I got out the other side.",
    stats: [
      { label: "Record", icon: "file-text",      value: "Not small" },
      { label: "Owned", icon: "fingerprint",       value: "Every bit of it" },
      { label: "Way out", icon: "door-open",     value: "Excalibur-Enterprises" },
      { label: "Friends for", icon: "handshake", value: "12 to 13 years" }
    ],
    timeline: [
      { when: "Childhood", h: "A chaotic kid in a chaotic house", icon: "house", p: [
        "My childhood was not calm. I was a chaotic kid in a chaotic house."
      ]},
      { when: "Teenage years", h: "The rules didn’t apply to me", icon: "lightning", p: [
        "By the time I was a teenager I’d already decided the rules didn’t apply to me. I was in and out of trouble constantly, fights at school, fights outside of it, people around me who thought I was fun to be around for exactly that reason."
      ]},
      { when: "It caught up", h: "The record", icon: "gavel", p: [
        "It escalated. I’m not going to pretend it didn’t. By the time it caught up with me properly I had a criminal record that is not small, and I’m not going to dress it up as a phase.",
        "The record is what it is. I own every one of them."
      ], record: ["Assault", "Battery", "Class A, intent to use", "Class A, intent to distribute", "Carrying an illegal weapon"] },
      { when: "The years after", h: "Hearing no before it was said", icon: "prohibit", p: [
        "The record followed me for years. It cost me jobs, several. You get to the final interview, they run the check, and you watch the energy in the room change.",
        "I got very good at hearing a no before it was said out loud."
      ]},
      { when: "The turning point", h: "Excalibur-Enterprises", icon: "handshake", p: [
        "The thing that finally gave me a way out was a person, not a system. Excalibur-Enterprises gave me a chance when nobody else would, and the reason is simple: the founder is one of my oldest friends.",
        "We’ve known each other twelve, thirteen years. They knew exactly who I was before the record, because they were there for most of it."
      ]},
      { when: "Now", now: true, h: "Still carrying it, still here", icon: "sun-horizon", p: [
        "I’m not going to say I fixed everything. I didn’t. I still have a record, I still have the history, and I still carry it.",
        "But I have a job I care about, a team that trusts me, and a reason to get up that isn’t just “because I have to.” That’s more than a lot of people get, and I know it."
      ]}
    ],
    quote: "I was not a victim of circumstance, I made choices, and I made bad ones."
  }
};
