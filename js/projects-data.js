window.PORTFOLIO_PROJECTS_EN = [
  {
    index: "01",
    id: "critter-pixel-flow",
    category: "mobile",
    layout: "portrait",
    kicker: "Mobile 2D Puzzle · Android .aab · 12/2026",
    title: "Critter Pixel Flow",
    tagline:
      "An offline-first portrait Android puzzle game combining a conveyor-shooter loop, a 5-slot waiting dock, 2D cel-shaded UI, and 100 unlockable pixel artworks.",
    demoVideo: {
      src: "assets/videos/critter-pixel-flow-demo.mp4",
      poster: "assets/critter-pixel-flow/02_gameplay.webp",
      label: "Watch Demo (60s)",
      title: "Critter Pixel Flow — Gameplay Demo (60s)",
      desc: "In-engine capture: Home, Levels 1–2, Victory, Pixel Albums & Level 40 gimmicks."
    },
    specs: [
      { label: "Role", value: "Solo Developer" },
      { label: "Engine", value: "Unity 6 (6000.3.18f1) · 2D URP" },
      { label: "Structure", value: "5 Assembly Definitions (Pure C# Core)" },
      { label: "QA & Tests", value: "69 NUnit Tests · 18 PlayMode Audits" },
      { label: "Build", value: "Android Release .aab (57.03 MB, IL2CPP)" }
    ],
    highlights: [
      "<strong>Architecture:</strong> Split the project into 5 Assembly Definitions with a pure C# simulation core (<code>noEngineReferences</code>) communicating through commands and events to keep logic decoupled from Unity views.",
      "<strong>Systems &amp; Polish:</strong> Built a symmetrical 2-row UI Toolkit HUD, 5 gimmicks, 3 boosters, 5 pixel-art albums, win-streak bonuses, offline daily challenges, colorblind/reduce-motion options, and SHA-256 JSON saves (v1 to v5).",
      "<strong>Tooling &amp; QA:</strong> Wrote a PNG-to-JSON Editor tool generating 100 solver-verified levels; added 160ms input buffering, trauma shake, hit-stop, 3-stem adaptive BGM (<code>PlayScheduled</code>), 69 NUnit EditMode tests, and 18 PlayMode audits.",
      "<strong>Monetization &amp; Build:</strong> Integrated Google Mobile Ads v11.8.0 (Rewarded/Interstitial) + UMP GDPR and Unity IAP (5 Billing v7+ SKUs). Pooled projectiles and VFX via <code>ObjectPool&lt;T&gt;</code> with chunked preloading, shipping a 57.03 MB IL2CPP <code>.aab</code>."
    ],
    stackText:
      "Unity 6 · 2D URP · UI Toolkit (UXML/USS) · 5 .asmdef · AdMob v11.8 & UMP GDPR · Unity IAP v7+ · 69 NUnit Tests · ObjectPool<T> · SHA-256 Save · IL2CPP AAB",
    gallery: [
      { src: "assets/critter-pixel-flow/01_home.webp", title: "Home Screen", desc: "2D cel-shaded home hub with the cat mascot holding the current 56×56 pixel artwork card." },
      { src: "assets/critter-pixel-flow/02_gameplay.webp", title: "Conveyor Shooter Gameplay", desc: "Two-row top HUD, rounded perimeter conveyor belt, 5-slot waiting dock, and pooled projectiles via ObjectPool<T>." },
      { src: "assets/critter-pixel-flow/03_gimmicks_boosters.webp", title: "Level 40: Mystery Units & Boosters", desc: "Later level featuring Mystery Units alongside Extra Dock, Color Bomb, and Column Shuffle boosters." },
      { src: "assets/critter-pixel-flow/04_albums.webp", title: "5 Pixel Art Albums (100 Artworks)", desc: "Gallery tracking unlocked pixel artworks and 1–3 star performance ratings across 5 themed albums." },
      { src: "assets/critter-pixel-flow/05_shop_iap.webp", title: "Shop (Unity IAP, 5 SKUs)", desc: "Google Play Billing v7+ storefront supporting No-Ads, Starter Pack, VIP Bundle, and Restore Purchases." },
      { src: "assets/critter-pixel-flow/06_victory.webp", title: "3-Star Victory & Coin Rewards", desc: "Completed pixel art reveal, real 1–3 star rating, animated coin pickup, and optional x2 Rewarded Ad." },
      { src: "assets/critter-pixel-flow/07_onboarding.webp", title: "Interactive Onboarding Spotlight", desc: "First-level spotlight overlay with pointer guidance teaching the 1-tap deploy mechanic." },
      { src: "assets/critter-pixel-flow/08_loading.webp", title: "Startup Preload Screen", desc: "Chunked startup preloading screen with mascot animations warming pools, audio, and album thumbnails." }
    ]
  },
  {
    index: "02",
    id: "tran-yeu-viet-su",
    category: "vr",
    layout: "landscape",
    kicker: "Capstone Project · VR Tower Defense · 06/2026 – 12/2026",
    title: "Tran Yeu Viet Su - VietVR Defense",
    tagline:
      "A Vietnamese-mythology VR tower defense game with first-person weapons, featuring 9-slice fantasy UI, 3-tier tower upgrades, VR comfort options, and 90Hz-targeted optimization.",
    demoVideo: {
      src: "assets/videos/tran-yeu-viet-su-demo.mp4",
      poster: "assets/tran-yeu-viet-su/02_fps_crossbow_combat.webp",
      label: "Watch Demo (50s)",
      title: "Tran Yeu Viet Su — VR Gameplay Demo (50s)",
      desc: "In-engine VR capture: Main Menu, 3D Buff Cards, Tower Upgrades, FPS Combat & Redesigned Wrist Wheel."
    },
    specs: [
      { label: "Role", value: "Unity Developer (Team of 5 · Systems, UI & Gameplay)" },
      { label: "Engine", value: "Unity 6 (6000.3.10f1) · URP · OpenXR" },
      { label: "Platforms", value: "Meta Quest 2/3/Pro · SteamVR" },
      { label: "Backend", value: "Supabase SDK · Meta/Steam Auth · Firebase" },
      { label: "Key Systems", value: "79 9-Slice Sprites · 8 VR Weapons · 4 Bosses" }
    ],
    highlights: [
      "<strong>Backend &amp; Auth:</strong> Integrated Supabase for player profiles and dual-currency sync, automatic login for Meta Quest, SteamVR, and OTP, a local-first shop with category filters, full VI/EN Unity Localization, and Firebase Analytics.",
      "<strong>9-Slice VR UI:</strong> Standardized 79 FantasyUI 9-slice sprites (fixing 27 zero-center borders); redesigned the 2-row 8-weapon wrist wheel with opaque backing (<code>sortingOrder &gt;= 200</code>), 9-enemy RPG library, and fade-blink VR comfort.",
      "<strong>Combat &amp; Feel:</strong> Raised combat eye height (~1.87m) across all 5 lanes; added a momentum buff (+30% tower speed, +18% weapon damage), in-place 3-tier tower upgrades with 3D tooltips, and 5-level VR haptics.",
      "<strong>VR Optimization:</strong> Reduced per-frame GC allocations using <code>SphereCastNonAlloc</code>, non-allocating hit-flash via <code>MaterialPropertyBlock</code>, and resolving Meta ISDK canvas memory leaks across all 4 boss stages targeting 90Hz VR."
    ],
    stackText:
      "Unity 6 · URP · OpenXR · XR Interaction Toolkit · Meta Quest & SteamVR · VR Fade-Blink · MaterialPropertyBlock · Supabase · Firebase · Unity Localization",
    gallery: [
      { src: "assets/tran-yeu-viet-su/01_vr_combat.webp", title: "VR Tabletop Defense (Vu Lan Temple)", desc: "Real-time tabletop defense with guardian towers, enemy waves, and spell effects." },
      { src: "assets/tran-yeu-viet-su/02_fps_crossbow_combat.webp", title: "First-Person Crossbow Combat", desc: "Aiming and firing the 3D crossbow alongside deployed guardian towers during a live wave." },
      { src: "assets/tran-yeu-viet-su/03_buff_3d_cards.webp", title: "3D In-Match Buff Cards", desc: "Floating 3D buff selection cards between waves modifying enemy health, speed, or tower durability." },
      { src: "assets/tran-yeu-viet-su/04_wrist_weapon_wheel.webp", title: "2-Row 8-Weapon Wrist Wheel", desc: "Diegetic VR weapon selector grouped by default and special weapons with an enemy-trait counter guide." },
      { src: "assets/tran-yeu-viet-su/05_campaign_royal.webp", title: "Campaign Map & Boss Tips", desc: "9-slice stage select with boss counter hints, weapon requirement shortcut, and I–IV stage gems." },
      { src: "assets/tran-yeu-viet-su/06_shop_armory.webp", title: "Weapon Shop & Category Filters", desc: "Local-first VR armory with All / Weapons / Upgrades filter tabs and cloud currency sync." },
      { src: "assets/tran-yeu-viet-su/07_library_bosses.webp", title: "Boss & Enemy RPG Library", desc: "Stat bars and lore for all 4 stage bosses, 5 common enemies, and 5 guardian towers in VI/EN." },
      { src: "assets/tran-yeu-viet-su/08_victory_ceremony.webp", title: "3-Star Victory Screen", desc: "Rotating sunburst backdrop, 1 to 3 star rating based on remaining base health, and currency tally." }
    ]
  },
  {
    index: "03",
    id: "treasure-diver",
    category: "3d",
    layout: "landscape",
    kicker: "3D Underwater Survival & Extraction · 10–12/2025 (Updated 12/2026)",
    title: "Treasure Diver: Deep-Sea Expedition",
    tagline:
      "A 12-level 3D underwater survival and extraction game across 4 ocean biomes with a live 3D lobby, dynamic SafeArea UI Toolkit, URP icon baking tools, and active skills against patrolling sharks.",
    demoVideo: {
      src: "assets/videos/treasure-diver-demo.mp4",
      poster: "assets/treasurediver/03_gameplay_hud_action.webp",
      label: "Watch Demo (69s)",
      title: "Treasure Diver — Gameplay Demo (69s)",
      desc: "In-engine capture: Live 3D Lobby, Leaderboard, Dive Gear Workshop, Underwater Extraction & 3-Star Victory."
    },
    specs: [
      { label: "Role", value: "Main Developer (Team of 2)" },
      { label: "Engine", value: "Unity 6 (6000.0.26f1) · URP 3D · DOTween" },
      { label: "Architecture", value: "Runtime Bootstrap · Typed Event Bus" },
      { label: "UI & QA", value: "SafeAreaContainer · 43 UI + 22 E2E Tests" },
      { label: "Key Systems", value: "12 Levels · 5 Shark AI · 3D Workshop" }
    ],
    highlights: [
      "<strong>Core Gameplay:</strong> Built 12 levels across 4 underwater biomes with depth-based oxygen and fog, 5 HFSM shark archetypes, Hydro-Dash (perfect-dodge bullet-time & i-frames), Smoke Bomb, thermal oxygen vents, pry-open abyss vaults, and an independent ascend button.",
      "<strong>Architecture &amp; Audio:</strong> Replaced reflection lookups with a runtime bootstrap and strongly-typed event bus; added <code>OverlapSphereNonAlloc</code> coin pickup, 15 Hz zero-GC shark sonar, depth low-pass audio, and backward-compatible dual saves.",
      "<strong>3D Preview &amp; Tooling:</strong> Shared a transparent <code>RenderTexture</code> 3D diver preview across the live lobby and workshop, and wrote Unity Editor scripts to bake 20 alpha-masked 3D gear icons, a 1024×1024 app icon, 7 backdrops, and automated 1080p60 demo recordings.",
      "<strong>UI &amp; QA:</strong> Built 6 UI Toolkit screens with dynamic <code>SafeAreaContainer</code> notch scaling, 43-point UI click regression and 22 E2E PlayMode scenarios; applied LOD, Occlusion Culling, GPU Instancing, and SRP Batcher."
    ],
    stackText:
      "Unity 6 · URP 3D · UI Toolkit (SafeAreaContainer) · DOTween · RenderTexture · URP Editor Baking · Cinemachine 3 · UnityHFSM · LOD & SRP Batcher",
    gallery: [
      { src: "assets/treasurediver/03_gameplay_hud_action.webp", title: "Underwater HUD, Threat Arc & Skills", desc: "Directional shark threat arc around the diver, depth fog, Surface Ascend button, Hydro-Dash, and Smoke Bomb." },
      { src: "assets/treasurediver/01_main_menu_hub.webp", title: "Live 3D Home Lobby", desc: "In-engine 3D coral backdrop with a real-time 3D diver preview, equipped gear bar, daily chest, and stage card." },
      { src: "assets/treasurediver/02_dive_gear_workshop.webp", title: "Dive Gear Workshop, Relics & Contracts", desc: "3-column hangar with a 360° 3D diver preview, 20 baked 3D gear icons, 12 collectible relics, and risk contract selector." },
      { src: "assets/treasurediver/04_victory_3star.webp", title: "3-Star Extraction Results", desc: "Extraction summary showing 3 gold stars, bonus gold breakdown, and Home, Retry, and Next actions." },
      { src: "assets/treasurediver/05_leaderboard.webp", title: "Diver Leaderboard", desc: "Best Dive and Total Treasure tabs with podium rows and a pinned player record bar." },
      { src: "assets/treasurediver/06_system_settings.webp", title: "Settings Modal", desc: "Translucent settings popup keeping the 3D ocean scene visible behind a 2×2 audio, haptics, and shake toggle grid." }
    ]
  }
];
