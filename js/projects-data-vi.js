window.PORTFOLIO_PROJECTS_VI = [
  {
    index: "01",
    id: "critter-pixel-flow",
    category: "mobile",
    layout: "portrait",
    kicker: "Mobile 2D Puzzle · Android .aab · 12/2026",
    title: "Critter Pixel Flow",
    tagline:
      "Game giải đố 2D màn hình dọc trên Android (chơi offline), kết hợp lối chơi bắn khối theo băng chuyền, 5 ô chờ và bộ sưu tập 100 tranh pixel mở khóa dần.",
    demoVideo: {
      src: "assets/videos/critter-pixel-flow-demo.mp4",
      poster: "assets/critter-pixel-flow/02_gameplay.webp",
      label: "Xem Demo (60s)",
      title: "Critter Pixel Flow — Gameplay Demo (60s)",
      desc: "Quay trực tiếp 60fps: Home, Màn 1–2, Chiến thắng, Album tranh & Màn 40."
    },
    specs: [
      { label: "Vai trò", value: "Solo Developer" },
      { label: "Engine", value: "Unity 6 · 2D URP" },
      { label: "Tổ chức code", value: "5 Assembly Definitions (Core thuần C#)" },
      { label: "Monetization", value: "AdMob · UMP GDPR · Unity IAP (5 gói)" },
      { label: "Đóng gói", value: "Android Build (.aab, IL2CPP)" }
    ],
    highlights: [
      "<strong>Tổ chức code:</strong> Chia project thành 5 Assembly Definitions, tách phần logic game bằng C# riêng khỏi phần hiển thị Unity cho gọn và dễ sửa.",
      "<strong>Gameplay &amp; UI:</strong> Làm lối chơi bắn khối trên băng chuyền, HUD bằng UI Toolkit, 5 loại ô đặc biệt trong màn, 3 booster, 5 album tranh pixel, thưởng chuỗi thắng, thử thách ngày, chế độ hỗ trợ mù màu/giảm chuyển động và lưu tiến độ bằng JSON.",
      "<strong>Tạo màn chơi &amp; Cảm giác chơi:</strong> Viết tool chuyển ảnh PNG sang JSON để tạo nhanh 100 màn chơi có kiểm tra màn giải được; thêm input buffer, rung camera, hit-stop và nhạc nền đổi theo trạng thái màn chơi.",
      "<strong>Quảng cáo, IAP &amp; Build:</strong> Tích hợp AdMob (Rewarded/Interstitial), UMP GDPR và Unity IAP (5 gói). Dùng <code>ObjectPool&lt;T&gt;</code> cho đạn/hiệu ứng, load sẵn pool và âm thanh ở màn Loading để vào game đỡ khựng rồi xuất bản Android <code>.aab</code>."
    ],
    stackText:
      "Unity 6 · 2D URP · UI Toolkit (UXML/USS) · Assembly Definitions · AdMob & UMP GDPR · Unity IAP · ObjectPool<T> · JSON Save · Android AAB",
    gallery: [
      { src: "assets/critter-pixel-flow/01_home.webp", title: "Màn hình Home", desc: "Giao diện chính phong cách 2D cel-shaded với nhân vật mèo cam ôm thẻ tranh pixel 56×56 hiện tại." },
      { src: "assets/critter-pixel-flow/02_gameplay.webp", title: "Gameplay băng chuyền", desc: "HUD phía trên, băng chuyền chạy quanh bàn chơi, 5 ô chờ và đạn dùng ObjectPool<T>." },
      { src: "assets/critter-pixel-flow/03_gimmicks_boosters.webp", title: "Màn 40: Khối ẩn & Boosters", desc: "Màn sau có thêm khối ẩn Mystery cùng 3 booster Extra Dock, Color Bomb và Column Shuffle." },
      { src: "assets/critter-pixel-flow/04_albums.webp", title: "5 Album Tranh Pixel (100 tranh)", desc: "Thư viện theo dõi tiến độ mở khóa 100 tranh pixel và chấm 1–3 sao theo từng màn." },
      { src: "assets/critter-pixel-flow/05_shop_iap.webp", title: "Cửa hàng (Unity IAP, 5 gói)", desc: "Cửa hàng dùng Google Play Billing hỗ trợ No-Ads, Starter Pack, VIP Bundle và khôi phục giao dịch." },
      { src: "assets/critter-pixel-flow/06_victory.webp", title: "Màn thắng 3 sao & Thưởng xu", desc: "Hiện trọn tranh pixel sau khi qua màn, chấm 1–3 sao, cộng thưởng xu và tùy chọn xem quảng cáo x2." },
      { src: "assets/critter-pixel-flow/07_onboarding.webp", title: "Hướng dẫn trực tiếp màn đầu", desc: "Lớp spotlight kèm bàn tay chỉ dẫn để người chơi làm quen thao tác chạm thả ngay màn đầu." },
      { src: "assets/critter-pixel-flow/08_loading.webp", title: "Màn hình Loading", desc: "Màn khởi động load sẵn pool, âm thanh và ảnh thu nhỏ album để lúc vào màn mượt hơn." }
    ]
  },
  {
    index: "02",
    id: "tran-yeu-viet-su",
    category: "vr",
    layout: "landscape",
    kicker: "Đồ án tốt nghiệp · VR Tower Defense · 06/2026 – 12/2026",
    title: "Trấn Yêu Việt Sử - VietVR Defense",
    tagline:
      "Game VR phòng thủ tháp kết hợp bắn vũ khí góc nhìn thứ nhất chủ đề thần thoại Việt, có nâng cấp tháp 3 cấp, hiệu ứng giảm chóng mặt VR và tối ưu cho kính VR.",
    demoVideo: {
      src: "assets/videos/tran-yeu-viet-su-demo.mp4",
      poster: "assets/tran-yeu-viet-su/02_fps_crossbow_combat.webp",
      label: "Xem Demo (50s)",
      title: "Trấn Yêu Việt Sử — VR Gameplay Demo (50s)",
      desc: "Quay trực tiếp VR 60fps: Sảnh Chính, Thẻ Bùa 3D, Nâng Cấp Tháp, Chiến Đấu FPS & Bảng Vũ Khí."
    },
    specs: [
      { label: "Vai trò", value: "Unity Developer (Nhóm 5 người · Systems, UI & Gameplay)" },
      { label: "Engine", value: "Unity 6 · URP · OpenXR" },
      { label: "Nền tảng", value: "Meta Quest 2/3/Pro · SteamVR" },
      { label: "Backend", value: "Supabase · Meta/Steam Auth · Firebase" },
      { label: "Hệ thống chính", value: "8 Vũ khí VR · Tháp 3 cấp · 4 Boss" }
    ],
    highlights: [
      "<strong>Backend &amp; Cửa hàng:</strong> Tích hợp Supabase đồng bộ hồ sơ và tiền tệ, đăng nhập trên Meta Quest / SteamVR / OTP, cửa hàng lưu trên máy trước rồi đồng bộ lên server (có lọc danh mục), song ngữ VI/EN và Firebase Analytics.",
      "<strong>UI &amp; Trải nghiệm VR:</strong> Làm menu chọn ải có gợi ý khắc chế Boss, thư viện chỉ số đủ 9 loại quái và 5 tháp, quân hàm, bảng chọn 8 vũ khí gắn ở cổ tay (xử lý không bị chồng vào vật thể 3D) và làm mờ chuyển cảnh đỡ chóng mặt VR.",
      "<strong>Gameplay &amp; Chiến đấu:</strong> Thêm cơ chế liên kích (tăng tốc đánh cho tháp và sát thương vũ khí), thẻ bùa 3D giữa trận, nâng cấp tháp 3 cấp kèm bảng thông số 3D, wave riêng từng màn và rung tay cầm VR.",
      "<strong>Tối ưu VR:</strong> Giảm tạo rác bộ nhớ mỗi frame bằng <code>SphereCastNonAlloc</code>, hiệu ứng trúng đòn bằng <code>MaterialPropertyBlock</code> và sửa lỗi rò bộ nhớ khi chơi qua 4 màn Boss."
    ],
    stackText:
      "Unity 6 · URP · OpenXR · XR Interaction Toolkit · Meta Quest & SteamVR · MaterialPropertyBlock · Supabase · Firebase · Unity Localization",
    gallery: [
      { src: "assets/tran-yeu-viet-su/01_vr_combat.webp", title: "Phòng thủ sa bàn VR (Chùa Vu Lan)", desc: "Chiến đấu trên sa bàn Chùa Vu Lan với các Thần Tướng, đợt quái và hiệu ứng kỹ năng thời gian thực." },
      { src: "assets/tran-yeu-viet-su/02_fps_crossbow_combat.webp", title: "Bắn Nỏ góc nhìn thứ nhất", desc: "Ngắm bắn Nỏ Cây 3D phối hợp cùng đội hình Thần Tướng trực tiếp trong đợt quái." },
      { src: "assets/tran-yeu-viet-su/03_buff_3d_cards.webp", title: "Chọn 3 thẻ Bùa 3D trong trận", desc: "Các thẻ bùa 3D nổi giữa đợt giúp giảm máu/tốc độ quái hoặc tăng độ bền cho tháp." },
      { src: "assets/tran-yeu-viet-su/04_wrist_weapon_wheel.webp", title: "Bảng chọn 8 vũ khí trên cổ tay", desc: "Menu vũ khí VR chia nhóm mặc định và đặc biệt, đi kèm bảng gợi ý khắc chế từng loại quái." },
      { src: "assets/tran-yeu-viet-su/05_campaign_royal.webp", title: "Màn chọn ải & Gợi ý khắc chế Boss", desc: "Màn chọn ải hiển thị Boss từng màn, gợi ý khắc chế, lối tắt mua vũ khí và 4 nút chọn màn I–IV." },
      { src: "assets/tran-yeu-viet-su/06_shop_armory.webp", title: "Hiệu Binh Khí & Bộ lọc danh mục", desc: "Cửa hàng lưu trên máy trước rồi đồng bộ tiền tệ qua Supabase, có bộ lọc theo nhóm vũ khí và nâng cấp." },
      { src: "assets/tran-yeu-viet-su/07_library_bosses.webp", title: "Tàng Thư Các — Thần Tướng & Yêu Ma", desc: "Thanh chỉ số và mô tả song ngữ VI/EN cho 5 Thần Tướng, 4 Boss và 5 quái thường." },
      { src: "assets/tran-yeu-viet-su/08_victory_ceremony.webp", title: "Màn chiến thắng 3 sao", desc: "Hiệu ứng hào quang xoay, chấm 1 đến 3 sao theo lượng máu thành trì còn lại và cộng thưởng Hồn Ngọc." }
    ]
  },
  {
    index: "03",
    id: "treasure-diver",
    category: "3d",
    layout: "landscape",
    kicker: "3D Mobile Casual · Sinh tồn dưới biển · 10/2025 – 12/2025",
    title: "Treasure Diver: Deep-Sea Expedition",
    tagline:
      "Game 3D mobile sinh tồn lặn tìm kho báu gồm 12 màn qua 4 vùng biển, có sảnh chính 3D trực tiếp, giao diện UI Toolkit hỗ trợ SafeArea và kỹ năng né cá mập.",
    demoVideo: {
      src: "assets/videos/treasure-diver-demo.mp4",
      poster: "assets/treasurediver/03_gameplay_hud_action.webp",
      label: "Xem Demo (69s)",
      title: "Treasure Diver — Gameplay Demo (69s)",
      desc: "Quay trực tiếp 60fps: Sảnh 3D, Bảng xếp hạng, Xưởng đồ lặn 3D, Lặn kho báu & Chiến thắng 3 sao."
    },
    specs: [
      { label: "Vai trò", value: "Main Developer (Nhóm 2 người)" },
      { label: "Engine", value: "Unity 6 · URP 3D · DOTween" },
      { label: "Kiến trúc", value: "Khởi tạo tập trung · Event Bus" },
      { label: "Giao diện", value: "6 màn UI Toolkit · SafeArea · RenderTexture" },
      { label: "Hệ thống chính", value: "12 màn · 5 AI Cá mập · Xưởng 3D" }
    ],
    highlights: [
      "<strong>Gameplay chính:</strong> Làm cơ chế bơi 3D qua 12 màn (4 vùng biển) với oxy và sương mù đổi theo độ sâu, 5 loại AI cá mập (UnityHFSM), Hydro-Dash (né chuẩn làm chậm thời gian), Bom khói, luồng khí oxy, rương kho báu và nút bơi lên mặt nước.",
      "<strong>Kiến trúc &amp; Âm thanh:</strong> Chuyển từ Reflection sang dùng Event Bus để các script giao tiếp rõ ràng hơn; tối ưu hút vàng và quét cá mập bằng <code>OverlapSphereNonAlloc</code>, thêm hiệu ứng âm thanh trầm theo độ sâu và đọc lại file save cũ.",
      "<strong>Sảnh 3D &amp; UI:</strong> Dùng chung khung xem nhân vật 3D (<code>RenderTexture</code>) cho cả sảnh chính và xưởng trang bị; dựng 6 màn UI Toolkit có <code>SafeAreaContainer</code> cho màn hình tai thỏ.",
      "<strong>Tối ưu hiển thị:</strong> Áp dụng LOD, Occlusion Culling, GPU Instancing và SRP Batcher để giảm draw call và giữ FPS ổn định trong cảnh san hô 3D."
    ],
    stackText:
      "Unity 6 · URP 3D · UI Toolkit (SafeAreaContainer) · DOTween · RenderTexture · Cinemachine 3 · UnityHFSM · LOD & SRP Batcher",
    gallery: [
      { src: "assets/treasurediver/03_gameplay_hud_action.webp", title: "HUD dưới nước, Vòng cảnh báo & Kỹ năng", desc: "Vòng cung cảnh báo hướng cá mập quanh thợ lặn, sương mù theo độ sâu, nút Bơi lên, Hydro-Dash và Bom khói." },
      { src: "assets/treasurediver/01_main_menu_hub.webp", title: "Sảnh chính 3D trực tiếp", desc: "Cảnh san hô 3D render trực tiếp trong URP với nhân vật thợ lặn 3D, thanh trang bị, rương ngày và thẻ chọn màn." },
      { src: "assets/treasurediver/02_dive_gear_workshop.webp", title: "Xưởng đồ lặn, Cổ vật & Hợp đồng", desc: "Bố cục 3 cột gồm khung xem thợ lặn 3D xoay 360°, 20 icon trang bị 3D, 12 cổ vật và chọn hợp đồng rủi ro." },
      { src: "assets/treasurediver/04_victory_3star.webp", title: "Tổng kết màn chơi 3 sao", desc: "Bảng kết quả 3 sao vàng, cộng thưởng vàng và 3 nút Về sảnh, Chơi lại, Màn tiếp." },
      { src: "assets/treasurediver/05_leaderboard.webp", title: "Bảng xếp hạng thợ lặn", desc: "Hai tab Kỷ lục 1 lượt lặn và Tổng kho báu kèm thanh hiển thị kỷ lục cá nhân." },
      { src: "assets/treasurediver/06_system_settings.webp", title: "Bảng Cài đặt", desc: "Popup cài đặt trên nền mờ vẫn thấy cảnh biển 3D phía sau với 4 công tắc âm thanh, rung và rung camera." }
    ]
  }
];
