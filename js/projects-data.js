window.PORTFOLIO_PROJECTS_EN = [
  {
    index: "01",
    id: "critter-pixel-flow",
    category: "mobile",
    layout: "portrait",
    kicker: "Mobile 2D Puzzle · Android .aab · 12/2026",
    title: "Critter Pixel Flow",
    tagline:
      "An offline portrait 2D puzzle game on Android combining conveyor block-shooting gameplay, a 5-slot waiting dock, and a collection of 100 unlockable pixel artworks.",
    demoVideo: {
      src: "assets/videos/critter-pixel-flow-demo.mp4",
      poster: "assets/critter-pixel-flow/02_gameplay.webp",
      label: "Watch Demo (60s)",
      title: "Critter Pixel Flow — Gameplay Demo (60s)",
      desc: "60fps capture: Home, Levels 1–2, Victory, Pixel Albums & Level 40."
    },
    specs: [
      { label: "Role", value: "Solo Developer" },
      { label: "Engine", value: "Unity 6 · 2D URP" },
      { label: "Code Structure", value: "5 Assembly Definitions (Pure C# Core)" },
      { label: "Monetization", value: "AdMob · UMP GDPR · Unity IAP (5 packs)" },
      { label: "Build", value: "Android Build (.aab, IL2CPP)" }
    ],
    highlights: [
      "<strong>Code Structure:</strong> Split the project into 5 Assembly Definitions, keeping pure C# game logic separate from Unity views so it stays clean and easy to fix.",
      "<strong>Gameplay &amp; UI:</strong> Built conveyor block-shooting gameplay, a UI Toolkit HUD, 5 special board mechanics, 3 boosters, 5 pixel-art albums, win-streak rewards, daily challenges, colorblind/reduce-motion options, and JSON progress saving.",
      "<strong>Level Tool &amp; Game Feel:</strong> Wrote a PNG-to-JSON tool to quickly create 100 solvable levels; added input buffering, camera shake, hit-stop, and adaptive background music.",
      "<strong>Ads, IAP &amp; Build:</strong> Integrated AdMob (Rewarded/Interstitial), UMP GDPR, and Unity IAP (5 packs). Used <code>ObjectPool&lt;T&gt;</code> for projectiles/VFX, preloaded pools and audio on the loading screen for smoother entry, and built an Android <code>.aab</code>."
    ],
    stackText:
      "Unity 6 · 2D URP · UI Toolkit (UXML/USS) · Assembly Definitions · AdMob & UMP GDPR · Unity IAP · ObjectPool<T> · JSON Save · Android AAB",
    gallery: [
      { src: "assets/critter-pixel-flow/01_home.webp", title: "Home Screen", desc: "2D cel-shaded home screen with the orange cat mascot holding the current 56×56 pixel artwork card." },
      { src: "assets/critter-pixel-flow/02_gameplay.webp", title: "Conveyor Gameplay", desc: "Top HUD, conveyor belt looping around the board, 5 waiting slots, and pooled projectiles via ObjectPool<T>." },
      { src: "assets/critter-pixel-flow/03_gimmicks_boosters.webp", title: "Level 40: Mystery Blocks & Boosters", desc: "Later level featuring Mystery blocks alongside Extra Dock, Color Bomb, and Column Shuffle boosters." },
      { src: "assets/critter-pixel-flow/04_albums.webp", title: "5 Pixel Art Albums (100 Artworks)", desc: "Gallery tracking unlock progress across 100 pixel artworks and 1–3 star ratings per level." },
      { src: "assets/critter-pixel-flow/05_shop_iap.webp", title: "Shop (Unity IAP, 5 Packs)", desc: "Storefront built on Google Play Billing supporting No-Ads, Starter Pack, VIP Bundle, and Restore Purchases." },
      { src: "assets/critter-pixel-flow/06_victory.webp", title: "3-Star Victory & Coin Rewards", desc: "Full pixel artwork reveal after clearing a stage, 1–3 star rating, coin rewards, and an optional x2 ad button." },
      { src: "assets/critter-pixel-flow/07_onboarding.webp", title: "First-Level Tutorial Overlay", desc: "Spotlight overlay with a hand pointer to guide players through the tap-to-deploy mechanic on level 1." },
      { src: "assets/critter-pixel-flow/08_loading.webp", title: "Loading Screen", desc: "Startup screen preloading pools, audio, and album thumbnails so stages open smoothly." }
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
      "A Vietnamese-mythology VR tower defense game with first-person weapons, featuring 3-level tower upgrades, VR comfort transitions, and performance tuning for VR headsets.",
    demoVideo: {
      src: "assets/videos/tran-yeu-viet-su-demo.mp4",
      poster: "assets/tran-yeu-viet-su/02_fps_crossbow_combat.webp",
      label: "Watch Demo (50s)",
      title: "Tran Yeu Viet Su — VR Gameplay Demo (50s)",
      desc: "60fps VR capture: Main Menu, 3D Buff Cards, Tower Upgrades, FPS Combat & Weapon Menu."
    },
    specs: [
      { label: "Role", value: "Unity Developer (Team of 5 · Systems, UI & Gameplay)" },
      { label: "Engine", value: "Unity 6 · URP · OpenXR" },
      { label: "Platforms", value: "Meta Quest 2/3/Pro · SteamVR" },
      { label: "Backend", value: "Supabase · Meta/Steam Auth · Firebase" },
      { label: "Key Systems", value: "8 VR Weapons · 3-Level Towers · 4 Bosses" }
    ],
    highlights: [
      "<strong>Backend &amp; Shop:</strong> Integrated Supabase to sync player profiles and currencies, login on Meta Quest / SteamVR / OTP, a shop that saves locally before syncing to the server (with category filters), VI/EN localization, and Firebase Analytics.",
      "<strong>VR UI &amp; Comfort:</strong> Built the stage-select menu with boss counter hints, a stat library covering all 9 enemies and 5 towers, player ranks, a wrist-mounted 8-weapon menu (prevented clipping into 3D objects), and fade transitions to reduce VR motion sickness.",
      "<strong>Gameplay &amp; Combat:</strong> Added combo buffs (boosting tower attack speed and weapon damage), mid-match 3D buff cards, 3-level tower upgrades with 3D stat panels, per-stage waves, and VR controller haptics.",
      "<strong>VR Optimization:</strong> Reduced per-frame memory allocations with <code>SphereCastNonAlloc</code>, built hit-flash effects via <code>MaterialPropertyBlock</code>, and fixed memory leaks across all 4 boss stages."
    ],
    stackText:
      "Unity 6 · URP · OpenXR · XR Interaction Toolkit · Meta Quest & SteamVR · MaterialPropertyBlock · Supabase · Firebase · Unity Localization",
    gallery: [
      { src: "assets/tran-yeu-viet-su/01_vr_combat.webp", title: "VR Tabletop Defense (Vu Lan Temple)", desc: "Real-time tabletop battle at Vu Lan Temple with guardian towers, enemy waves, and skill effects." },
      { src: "assets/tran-yeu-viet-su/02_fps_crossbow_combat.webp", title: "First-Person Crossbow Combat", desc: "Aiming and firing the 3D crossbow alongside deployed guardian towers during an active wave." },
      { src: "assets/tran-yeu-viet-su/03_buff_3d_cards.webp", title: "3D In-Match Buff Cards", desc: "Floating 3D buff cards between waves to weaken enemy health/speed or boost tower durability." },
      { src: "assets/tran-yeu-viet-su/04_wrist_weapon_wheel.webp", title: "8-Weapon Wrist Menu", desc: "VR weapon menu split into default and special weapons, paired with an enemy counter guide." },
      { src: "assets/tran-yeu-viet-su/05_campaign_royal.webp", title: "Stage Select & Boss Counter Hints", desc: "Stage select screen showing each stage's boss, counter tips, weapon shop shortcut, and I–IV stage buttons." },
      { src: "assets/tran-yeu-viet-su/06_shop_armory.webp", title: "Weapon Shop & Category Filters", desc: "Shop saving locally before syncing currency via Supabase, with filter tabs for weapons and upgrades." },
      { src: "assets/tran-yeu-viet-su/07_library_bosses.webp", title: "Guardian & Enemy Library", desc: "Stat bars and VI/EN descriptions for all 5 guardian towers, 4 bosses, and 5 common enemies." },
      { src: "assets/tran-yeu-viet-su/08_victory_ceremony.webp", title: "3-Star Victory Screen", desc: "Rotating halo effect, 1 to 3 star rating based on remaining base health, and currency rewards." }
    ]
  },
  {
    index: "03",
    id: "treasure-diver",
    category: "3d",
    layout: "landscape",
    kicker: "3D Mobile Casual · Underwater Survival · 10/2025 – 12/2025",
    title: "Treasure Diver: Deep-Sea Expedition",
    tagline:
      "A 12-level 3D mobile underwater survival game across 4 ocean zones, featuring a live 3D lobby, SafeArea-ready UI Toolkit screens, and active skills to dodge sharks.",
    demoVideo: {
      src: "assets/videos/treasure-diver-demo.mp4",
      poster: "assets/treasurediver/03_gameplay_hud_action.webp",
      label: "Watch Demo (69s)",
      title: "Treasure Diver — Gameplay Demo (69s)",
      desc: "60fps capture: Live 3D Lobby, Leaderboard, Dive Gear Workshop, Underwater Run & 3-Star Victory."
    },
    specs: [
      { label: "Role", value: "Main Developer (Team of 2)" },
      { label: "Engine", value: "Unity 6 · URP 3D · DOTween" },
      { label: "Architecture", value: "Centralized Init · Event Bus" },
      { label: "UI", value: "6 UI Toolkit Screens · SafeArea · RenderTexture" },
      { label: "Key Systems", value: "12 Levels · 5 Shark AI · 3D Workshop" }
    ],
    highlights: [
      "<strong>Core Gameplay:</strong> Built 3D diving across 12 levels (4 ocean zones) with depth-based oxygen and fog, 5 shark AI types (UnityHFSM), Hydro-Dash (perfect dodge slow-motion), Smoke Bomb, oxygen vents, treasure vaults, and a surface ascend button.",
      "<strong>Architecture &amp; Audio:</strong> Moved from Reflection to an Event Bus so scripts communicate more clearly; optimized coin pickup and shark detection with <code>OverlapSphereNonAlloc</code>, added depth-muffled audio, and kept old save compatibility.",
      "<strong>3D Lobby &amp; UI:</strong> Shared a 3D character preview (<code>RenderTexture</code>) across both the main lobby and gear workshop; built 6 UI Toolkit screens with <code>SafeAreaContainer</code> for notched displays.",
      "<strong>Rendering Optimization:</strong> Applied LOD, Occlusion Culling, GPU Instancing, and SRP Batcher to reduce draw calls and keep FPS steady in 3D coral scenes."
    ],
    stackText:
      "Unity 6 · URP 3D · UI Toolkit (SafeAreaContainer) · DOTween · RenderTexture · Cinemachine 3 · UnityHFSM · LOD & SRP Batcher",
    gallery: [
      { src: "assets/treasurediver/03_gameplay_hud_action.webp", title: "Underwater HUD, Threat Arc & Skills", desc: "Directional shark warning arc around the diver, depth fog, Ascend button, Hydro-Dash, and Smoke Bomb." },
      { src: "assets/treasurediver/01_main_menu_hub.webp", title: "Live 3D Home Lobby", desc: "Live 3D coral scene rendered in URP with the 3D diver preview, gear bar, daily chest, and stage card." },
      { src: "assets/treasurediver/02_dive_gear_workshop.webp", title: "Dive Gear Workshop, Relics & Contracts", desc: "3-column layout with a 360° 3D diver preview, 20 3D gear icons, 12 relics, and risk contract selection." },
      { src: "assets/treasurediver/04_victory_3star.webp", title: "3-Star Stage Summary", desc: "Results panel showing 3 gold stars, gold rewards, and Home, Retry, and Next buttons." },
      { src: "assets/treasurediver/05_leaderboard.webp", title: "Diver Leaderboard", desc: "Best Dive and Total Treasure tabs with top rankings and a pinned personal record bar." },
      { src: "assets/treasurediver/06_system_settings.webp", title: "Settings Popup", desc: "Translucent settings modal over the live 3D ocean scene with 4 audio, vibration, and camera-shake toggles." }
    ]
  }
];
