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
    specs: [
      { label: "Role", value: "Solo Developer" },
      { label: "Engine", value: "Unity 6 (6000.3.18f1) · 2D URP" },
      { label: "Structure", value: "5 Assembly Definitions (Pure C# Core)" },
      { label: "Testing", value: "64 NUnit EditMode · PlayMode UI Tests" },
      { label: "Build", value: "Android Release .aab (57.03 MB, IL2CPP)" }
    ],
    highlights: [
      "Split the project into 5 Assembly Definitions with a pure C# simulation core (<code>noEngineReferences</code>) communicating through commands and events, running 64 NUnit tests outside Unity.",
      "Built 5 gimmicks, 3 boosters, 5 pixel-art albums, win-streak bonuses, offline daily challenges, colorblind symbol and reduce-motion accessibility options, plus SHA-256 JSON saves (v1 to v5).",
      "Wrote a PNG-to-JSON level tool generating 100 solver-verified levels; added 160ms input buffering, trauma camera shake, hit-stop, 6-voice pooled stereo SFX, and 3-stem adaptive BGM synced with <code>PlayScheduled</code>.",
      "Integrated UMP GDPR consent, ad frequency caps, and Unity IAP (5 Google Play Billing v7+ SKUs). Kept 60 FPS with chunked preloading and <code>ObjectPool&lt;T&gt;</code>, then built a 57.03 MB IL2CPP <code>.aab</code>."
    ],
    stackText:
      "Unity 6 · 2D URP · UI Toolkit (UXML/USS) · 5 .asmdef · ObjectPool<T> · Adaptive BGM · Unity IAP v7+ · UMP GDPR · SHA-256 Save · NUnit 64 · Blender · IL2CPP AAB",
    gallery: [
      { src: "assets/critter-pixel-flow/01_home.webp", title: "Home Screen", desc: "2D cel-shaded home hub with the cat mascot holding the current 56×56 pixel artwork card." },
      { src: "assets/critter-pixel-flow/02_gameplay.webp", title: "Conveyor Shooter Gameplay", desc: "Two-row top HUD, rounded perimeter conveyor belt, 5-slot waiting dock, and pooled projectiles at 60 FPS." },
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
    kicker: "Capstone Project · VR Tower Defense & PC Playtest · 06/2026 – 12/2026",
    title: "Tran Yeu Viet Su - VietVR Defense",
    tagline:
      "A Vietnamese-mythology VR tower defense game with first-person weapons, featuring 9-slice fantasy UI, 3-tier tower upgrades, 90Hz VR performance fixes, and a full PC playtest mode.",
    specs: [
      { label: "Role", value: "Unity Developer (Systems, UI & Gameplay)" },
      { label: "Engine", value: "Unity 6 (6000.3.10f1) · URP · OpenXR" },
      { label: "Platforms", value: "Meta Quest 2/3/Pro · SteamVR · PC Playtest" },
      { label: "Backend", value: "Supabase SDK · Meta/Steam Auth · Firebase" },
      { label: "Testing", value: "Automated PlayMode Runtime & UI Checks" }
    ],
    highlights: [
      "Integrated Supabase for player profiles and dual-currency sync, automatic login for Meta Quest, SteamVR, and OTP, a local-first shop with category filters, full VI/EN Unity Localization, and Firebase Analytics.",
      "Rebuilt 9-slice UI across the campaign map (boss counter tips, I–IV stage buttons), a 9-enemy RPG stat library, player ranks, a 2-row wrist weapon wheel (8 weapons), and VR comfort settings with fade-blink transitions.",
      "Added a combat momentum buff (+30% tower speed, +18% weapon damage), in-place 3-tier tower upgrades with 3D tooltips, per-stage waves, a next-wave preview HUD, and non-allocating hit-flash via <code>MaterialPropertyBlock</code>.",
      "Optimized 90Hz VR hot paths (<code>SphereCastNonAlloc</code>, fixed Meta ISDK canvas leaks) and built an automatic mouse/keyboard PC playtest rig supporting all 8 weapons and 4 boss fights."
    ],
    stackText:
      "Unity 6 · URP · OpenXR · XR Interaction Toolkit · VR Fade-Blink · PC Playtest Rig · MaterialPropertyBlock · Supabase · Firebase · Unity Localization",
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
    kicker: "3D Underwater Survival & Extraction · 10/2025 – 12/2026",
    title: "Treasure Diver: Deep-Sea Expedition",
    tagline:
      "A 12-level 3D underwater survival and extraction game across 4 ocean biomes with a live 3D lobby, URP icon baking tools, and active skills against patrolling sharks.",
    links: [
      { label: "YouTube Demo", url: "https://youtu.be/dvkIm3zEfVY", primary: true },
      { label: "GitLab Source", url: "https://gitlab.com/cquyet033/treasurediver", primary: false }
    ],
    specs: [
      { label: "Role", value: "Main Developer" },
      { label: "Engine", value: "Unity 6 (6000.0.26f1) · URP 3D" },
      { label: "Architecture", value: "Runtime Loader · Typed Event Bus" },
      { label: "Gameplay & 3D", value: "4 Biomes · Live 3D Lobby · HFSM" },
      { label: "Testing", value: "PlayMode UI, Click & E2E Tests" }
    ],
    highlights: [
      "Built 12 levels across 4 underwater biomes with depth-based oxygen and fog, 5 HFSM shark archetypes, Hydro-Dash (perfect-dodge bullet-time & i-frames), Smoke Bomb, thermal oxygen vents, pry-open abyss vaults, and an independent ascend button.",
      "Replaced reflection lookups with a runtime loader and strongly-typed event bus; added non-allocating coin pickup (<code>OverlapSphereNonAlloc</code>), directional shark sonar, depth-driven low-pass audio, gear passive perks, 12 collectibles, and 4 risk contracts.",
      "Shared a transparent <code>RenderTexture</code> 3D diver preview across the live lobby and workshop, and wrote Unity Editor scripts to bake 20 alpha-masked 3D gear icons, a 1024×1024 app icon, and 7 3D backdrops in URP.",
      "Unified 6 UI Toolkit screens, boot loading, and tutorial overlays with automated PlayMode E2E and click raycast tests, plus LOD, Occlusion Culling, GPU Instancing, and SRP Batcher optimization."
    ],
    stackText:
      "Unity 6 · URP 3D · UI Toolkit (9-Slice) · RenderTexture · URP Editor Baking · Cinemachine 3 · UnityHFSM · Dynamic Low-Pass Audio · PlayMode E2E Tests",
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
