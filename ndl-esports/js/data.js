// NDL ESPORTS — Official Brand & Competitive Data Model
const NDL_DATA = {
  org: {
    name: "NDL ESPORTS",
    tag: "NDL",
    founded: "2023",
    headquarters: "Mumbai, India",
    discordInvite: "https://discord.gg/ndlesports",
    stats: [
      { label: "Community Members", value: "16,400+" },
      { label: "Championship Titles", value: "14" },
      { label: "Total Prize Earnings", value: "₹24,50,000" },
      { label: "Daily Scrim Lobbies", value: "3 Divisions" }
    ]
  },

  // Match Schedule & Results (HLTV / VLR.gg style)
  fixtures: [
    {
      id: "fix-1",
      tournament: "Valorant Challengers South Asia • Upper Bracket Final",
      date: "Nov 14, 2026",
      time: "19:00 IST",
      format: "BO3",
      teamA: { name: "NDL Shadow", tag: "NDL", score: 0 },
      teamB: { name: "Team Velocity", tag: "VLX", score: 0 },
      status: "LIVE TODAY",
      statusClass: "live",
      mapInfo: "Ascent • Haven • Sunset",
      streamUrl: "https://youtube.com/@NDLEsports"
    },
    {
      id: "fix-2",
      tournament: "BGMI Pro League Season 4 • Grand Finals Day 2",
      date: "Nov 18, 2026",
      time: "17:30 IST",
      format: "6 Matches",
      teamA: { name: "NDL Phoenix", tag: "NDL", score: "-" },
      teamB: { name: "Top 16 Squads", tag: "FINALS", score: "-" },
      status: "UPCOMING",
      statusClass: "upcoming",
      mapInfo: "Erangel • Miramar • Sanhok",
      streamUrl: "https://youtube.com/@NDLEsports"
    },
    {
      id: "fix-3",
      tournament: "Free Fire National Circuit • Semifinals",
      date: "Nov 22, 2026",
      time: "18:00 IST",
      format: "BO6",
      teamA: { name: "NDL Titans", tag: "NDL", score: "-" },
      teamB: { name: "12 Squads", tag: "GRP A", score: "-" },
      status: "SCHEDULED",
      statusClass: "upcoming",
      mapInfo: "Bermuda • Purgatory • Alpine",
      streamUrl: "https://youtube.com/@NDLEsports"
    },
    {
      id: "fix-4",
      tournament: "Valorant Autumn Masters 2026 • Grand Final",
      date: "Oct 28, 2026",
      time: "20:00 IST",
      format: "BO5",
      teamA: { name: "NDL Shadow", tag: "NDL", score: 3 },
      teamB: { name: "Frostbite Gaming", tag: "FBG", score: 1 },
      status: "WON (3 - 1)",
      statusClass: "completed",
      mapInfo: "Haven (13-9) • Bind (14-12) • Sunset (13-7)",
      streamUrl: "https://youtube.com/@NDLEsports"
    }
  ],

  // Active Divisions & Player Rosters
  rosters: [
    {
      id: "p-vortex",
      ign: "V0RT3X",
      realName: "Aarav Sharma",
      role: "In-Game Leader (IGL)",
      game: "bgmi",
      gameTitle: "BGMI / PUBG",
      country: "India",
      age: 21,
      stats: { rating: "1.42", kd: "7.40", winRate: "48%", mvps: 28 },
      gear: {
        device: "iPhone 16 Pro Max",
        sens: "Full Gyroscope (300%)",
        controls: "4-Finger Claw",
        audio: "HyperX Cloud II"
      },
      bio: "Founding member and shot-caller for NDL BGMI. Renowned for aggressive circle rotations and late-game vehicle flanks in tier-1 competitive lobbies.",
      socials: { youtube: "https://youtube.com", twitter: "https://x.com", instagram: "https://instagram.com" }
    },
    {
      id: "p-cypher",
      ign: "CYPHER",
      realName: "Rohan Patel",
      role: "Primary Fragger",
      game: "bgmi",
      gameTitle: "BGMI / PUBG",
      country: "India",
      age: 19,
      stats: { rating: "1.58", kd: "8.15", winRate: "52%", mvps: 34 },
      gear: {
        device: "iPad Pro M4 (13-inch)",
        sens: "Gyroscope 280%",
        controls: "5-Finger Claw",
        audio: "Bose QC20"
      },
      bio: "Close-range reflex specialist. Holds the official Scrims record for 18 kills in a single finals lobby.",
      socials: { youtube: "https://youtube.com", twitter: "https://x.com", instagram: "https://instagram.com" }
    },
    {
      id: "p-deadshot",
      ign: "DEADSHOT",
      realName: "Kabir Verma",
      role: "Long-Range Marksman",
      game: "bgmi",
      gameTitle: "BGMI / PUBG",
      country: "India",
      age: 20,
      stats: { rating: "1.32", kd: "6.85", winRate: "45%", mvps: 19 },
      gear: {
        device: "iPhone 15 Pro",
        sens: "Custom Sniper ADS 45%",
        controls: "4-Finger Claw",
        audio: "Apple EarPods 3.5mm"
      },
      bio: "Precision sniper anchor. Responsible for opening knockdowns across 300+ meters before squad breaches.",
      socials: { youtube: "https://youtube.com", twitter: "https://x.com", instagram: "https://instagram.com" }
    },
    {
      id: "p-kronos",
      ign: "KRONOS",
      realName: "Dev Singhania",
      role: "Duelist (Jett / Raze)",
      game: "valorant",
      gameTitle: "Valorant PC",
      country: "India",
      age: 20,
      stats: { rating: "1.34", acs: "278.4", kd: "1.48", headshotRate: "38.6%" },
      gear: {
        mouse: "Logitech G Pro X Superlight 2",
        dpi: "800 DPI • 0.32 In-Game (256 eDPI)",
        keyboard: "Wooting 60HE (Rapid Trigger 0.1mm)",
        monitor: "ZOWIE XL2566K (360Hz DyAc+)"
      },
      bio: "Explosive entry duelist known for crisp knife mechanics, aggressive Operator picks, and multi-frag clutch rounds in VCT South Asia.",
      socials: { youtube: "https://youtube.com", twitter: "https://x.com", instagram: "https://instagram.com" }
    },
    {
      id: "p-valkyrie",
      ign: "VALKYRIE",
      realName: "Ananya Sen",
      role: "Initiator (Sova / Fade)",
      game: "valorant",
      gameTitle: "Valorant PC",
      country: "India",
      age: 22,
      stats: { rating: "1.18", acs: "214.2", kd: "1.24", kastRate: "78.4%" },
      gear: {
        mouse: "Razer DeathAdder V3 Pro",
        dpi: "400 DPI • 0.58 In-Game",
        keyboard: "SteelSeries Apex Pro TKL",
        monitor: "BenQ ZOWIE 240Hz"
      },
      bio: "The reconnaissance backbone of NDL Valorant. Meticulous lineup memory paired with sharp crosshair placement on site retakes.",
      socials: { youtube: "https://youtube.com", twitter: "https://x.com", instagram: "https://instagram.com" }
    },
    {
      id: "p-blaze",
      ign: "BLAZE",
      realName: "Aryan Roy",
      role: "Rusher & Flanker",
      game: "freefire",
      gameTitle: "Free Fire Max",
      country: "India",
      age: 18,
      stats: { rating: "1.49", kd: "9.20", headshotRate: "74%", mvps: 42 },
      gear: {
        device: "ROG Phone 8 Pro (165Hz)",
        sens: "General 98 • Red Dot 95",
        controls: "4-Finger Claw",
        audio: "HyperX Cloud Earbuds"
      },
      bio: "Rapid gloo-wall placement speed and decisive shotgun close-quarter execution across competitive Bermuda lobbies.",
      socials: { youtube: "https://youtube.com", twitter: "https://x.com", instagram: "https://instagram.com" }
    }
  ],

  // Community Tournaments & Daily Scrims
  tournaments: [
    {
      id: "tourney-winter-cup",
      title: "NDL WINTER INVITATIONAL 2026",
      game: "BGMI (Squad FPP)",
      prizePool: "₹1,00,000",
      firstPlace: "₹50,000",
      secondPlace: "₹25,000",
      thirdPlace: "₹15,000",
      mvpPrize: "₹10,000",
      dates: "November 25 – 28, 2026",
      slotsTotal: 64,
      slotsBooked: 54,
      entryFee: "Free (Competitive Application)",
      status: "REGISTRATION OPEN",
      rules: [
        "All players must be Level 45+ with 100+ matches in the current ranked season.",
        "Emulators, tablets/iPads, and trigger triggers are strictly prohibited.",
        "Clean anti-cheat check required; POV recording mandatory for the top 8 finalists.",
        "Team Captains must report to #scrim-captains on Discord 30 minutes before match time."
      ]
    },
    {
      id: "tourney-spike-clash",
      title: "VALORANT CHALLENGER SERIES S4",
      game: "Valorant PC (5v5)",
      prizePool: "₹50,000",
      firstPlace: "₹30,000",
      secondPlace: "₹15,000",
      thirdPlace: "₹5,000",
      mvpPrize: "₹5,000",
      dates: "December 05 – 08, 2026",
      slotsTotal: 16,
      slotsBooked: 12,
      entryFee: "Free Entry",
      status: "REGISTRATION OPEN",
      rules: [
        "Vanguard Anti-Cheat active with verified clean match logs.",
        "Server: Mumbai / Singapore 1 by mutual consensus.",
        "Best of 1 until Semifinals; Best of 3 for the Grand Final.",
        "Map veto conducted in Discord match channel 20 minutes before game start."
      ]
    }
  ],

  // Daily Scrim Schedules
  scrims: [
    {
      name: "Tier-1 Invitation Scrims",
      game: "BGMI Squad",
      time: "19:00 IST Daily",
      maps: "Erangel • Miramar",
      entry: "Top 100 Verified Teams",
      status: "LIVE TONIGHT"
    },
    {
      name: "Open Community Scrims",
      game: "BGMI / Free Fire",
      time: "21:00 IST Daily",
      maps: "Erangel • Sanhok",
      entry: "Open to Discord Members",
      status: "OPEN"
    },
    {
      name: "Valorant 5v5 Custom Night",
      game: "Valorant PC",
      time: "22:30 IST Daily",
      maps: "Ascent • Haven • Sunset",
      entry: "Ascendant+ Verified",
      status: "HOT"
    }
  ],

  // Limited Apparel & Jersey Drop (100 Thieves style)
  merch: [
    {
      id: "m-pro-jersey",
      title: "2026 Official Pro Jersey",
      category: "Pro Athlete Kit",
      price: "₹1,299",
      specs: "Aerodynamic moisture-wicking micro-mesh, athletic slim cut, high-density embroidered crest."
    },
    {
      id: "m-core-hoodie",
      title: "NDL Stealth Heavyweight Hoodie",
      category: "Streetwear Core",
      price: "₹2,499",
      specs: "420 GSM brushed French terry cotton, double-layered hood, matte tonal embroidery."
    },
    {
      id: "m-deskmat",
      title: "Speed-Control Precision Deskmat",
      category: "Esports Hardware",
      price: "₹899",
      specs: "900 x 400 x 4mm micro-woven stitched border cloth, low static friction surface."
    }
  ],

  // Frequently Asked Questions
  faqs: [
    {
      q: "How does a squad register for NDL tournaments?",
      a: "Click 'Register Squad' on any open tournament banner. Complete the team roster form with in-game IDs and Discord tags. Verified team captains receive room credentials directly via Discord DM 30 minutes before match kickoff."
    },
    {
      q: "Are the daily community scrims free of charge?",
      a: "Yes. All daily NDL practice scrims and seasonal cups are 100% free to enter. We do not charge registration fees or require paid memberships."
    },
    {
      q: "How does NDL scout and recruit new roster players?",
      a: "Our coaching staff monitors leaderboard performances in our daily Tier-1 scrims and official tournaments. Outstanding individual performers are invited to private evaluation lobbies for our developmental and main rosters."
    },
    {
      q: "How are tournament prize payouts handled?",
      a: "Prize winnings are disbursed directly to the winning team captain via Direct Bank Transfer or UPI within 48 to 72 hours following anti-cheat verification."
    }
  ]
};
