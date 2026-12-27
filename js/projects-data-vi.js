window.PORTFOLIO_PROJECTS_VI = [
  {
    index: "01",
    id: "critter-pixel-flow",
    category: "mobile",
    layout: "portrait",
    kicker: "Mobile 2D Puzzle · Android .aab · 12/2026",
    title: "Critter Pixel Flow",
    tagline:
      "Game giải đố 2D màn hình dọc trên Android (chơi offline) kết hợp băng chuyền bắn khối, 5 ô chờ, giao diện 2D cel-shaded và 100 tranh pixel mở khóa dần.",
    specs: [
      { label: "Vai trò", value: "Solo Developer" },
      { label: "Engine", value: "Unity 6 (6000.3.18f1) · 2D URP" },
      { label: "Tổ chức code", value: "5 Assembly Definitions (Core thuần C#)" },
      { label: "Kiểm thử", value: "64 NUnit EditMode · PlayMode UI Tests" },
      { label: "Đóng gói", value: "Android Release .aab (57.03 MB, IL2CPP)" }
    ],
    highlights: [
      "Tách dự án thành 5 Assembly Definitions với lõi mô phỏng thuần C# (<code>noEngineReferences</code>) giao tiếp qua command và event nên chạy được 64 NUnit test độc lập ngoài Unity.",
      "Phát triển 5 chướng ngại, 3 booster, 5 album tranh pixel, thưởng chuỗi thắng, thử thách hàng ngày offline, chế độ mù màu/giảm chuyển động và hệ thống lưu JSON v1–v5 kiểm tra mã băm SHA-256.",
      "Viết tool chuyển PNG sang JSON sinh 100 màn đã kiểm tra độ giải được bằng solver; bổ sung đệm thao tác 160ms, rung camera theo trauma, hit-stop, SFX stereo 6 kênh và nhạc nền thích ứng 3 tầng (<code>PlayScheduled</code>).",
      "Tích hợp UMP GDPR, giới hạn tần suất quảng cáo và Unity IAP (5 gói Billing v7+). Giữ ổn định 60 FPS với preload chia lô và <code>ObjectPool&lt;T&gt;</code>, sau đó xuất bản Android IL2CPP <code>.aab</code> 57.03 MB."
    ],
    stackText:
      "Unity 6 · 2D URP · UI Toolkit (UXML/USS) · 5 .asmdef · ObjectPool<T> · Nhạc thích ứng · Unity IAP v7+ · UMP GDPR · SHA-256 Save · NUnit 64 · Blender · IL2CPP AAB",
    gallery: [
      { src: "assets/critter-pixel-flow/01_home.webp", title: "Màn hình Home", desc: "Giao diện chính 2D cel-shaded với linh vật Mèo Cam ôm thẻ tranh pixel 56×56 hiện tại." },
      { src: "assets/critter-pixel-flow/02_gameplay.webp", title: "Gameplay băng chuyền", desc: "HUD 2 tầng phía trên, băng chuyền bo tròn 4 góc, 5 ô chờ và đạn dùng ObjectPool ở 60 FPS." },
      { src: "assets/critter-pixel-flow/03_gimmicks_boosters.webp", title: "Màn 40: Mystery Units & Boosters", desc: "Màn chơi sau có các khối ẩn Mystery cùng 3 booster Extra Dock, Color Bomb và Column Shuffle." },
      { src: "assets/critter-pixel-flow/04_albums.webp", title: "5 Album Tranh Pixel (100 tranh)", desc: "Thư viện theo dõi tiến độ mở khóa 100 tranh pixel và chấm 1–3 sao theo từng màn." },
      { src: "assets/critter-pixel-flow/05_shop_iap.webp", title: "Cửa hàng (Unity IAP, 5 gói)", desc: "Cửa hàng Google Play Billing v7+ hỗ trợ No-Ads, Starter Pack, VIP Bundle và khôi phục giao dịch." },
      { src: "assets/critter-pixel-flow/06_victory.webp", title: "Màn thắng 3 sao & Thưởng xu", desc: "Hiện trọn tranh pixel sau khi qua màn, chấm 1–3 sao thực, hiệu ứng xu bay và tùy chọn xem quảng cáo x2." },
      { src: "assets/critter-pixel-flow/07_onboarding.webp", title: "Hướng dẫn trực tiếp màn đầu", desc: "Lớp spotlight kèm bàn tay chỉ dẫn giúp người chơi làm quen thao tác chạm thả trong 1 giây." },
      { src: "assets/critter-pixel-flow/08_loading.webp", title: "Màn hình Loading & Preload", desc: "Màn khởi động chia lô preload pool, âm thanh và ảnh thu nhỏ album giúp vào trận mượt." }
    ]
  },
  {
    index: "02",
    id: "tran-yeu-viet-su",
    category: "vr",
    layout: "landscape",
    kicker: "Đồ án tốt nghiệp · VR Tower Defense & PC Playtest · 06/2026 – 12/2026",
    title: "Trấn Yêu Việt Sử - VietVR Defense",
    tagline:
      "Game VR phòng thủ tháp kết hợp vũ khí góc nhìn thứ nhất chủ đề thần thoại Việt, nâng cấp giao diện 9-slice, nâng cấp tháp 3 bậc, tối ưu 90Hz VR và chế độ test trên PC.",
    specs: [
      { label: "Vai trò", value: "Unity Developer (Systems, UI & Gameplay)" },
      { label: "Engine", value: "Unity 6 (6000.3.10f1) · URP · OpenXR" },
      { label: "Nền tảng", value: "Meta Quest 2/3/Pro · SteamVR · PC Playtest" },
      { label: "Backend", value: "Supabase SDK · Meta/Steam Auth · Firebase" },
      { label: "Kiểm thử", value: "PlayMode Runtime & UI Tests tự động" }
    ],
    highlights: [
      "Tích hợp Supabase đồng bộ hồ sơ và 2 loại tiền tệ, đăng nhập tự động trên Meta Quest, SteamVR, OTP, cửa hàng local-first có bộ lọc danh mục, song ngữ VI/EN hoàn chỉnh và Firebase Analytics.",
      "Thiết kế lại giao diện 9-slice cho chọn ải (gợi ý Boss, 4 nút I–IV), thư viện chỉ số đủ 9 loại quái và 5 tháp, quân hàm, bảng chọn 8 vũ khí 2 hàng trên cổ tay và tùy chọn fade-blink giảm say VR.",
      "Thêm cơ chế liên kích (+30% tốc đánh tháp, +18% sát thương vũ khí), nâng cấp tháp 3 bậc kèm tooltip 3D, bộ wave riêng từng màn, thanh xem trước đợt quái kế và hit-flash không tạo rác bằng <code>MaterialPropertyBlock</code>.",
      "Tối ưu vòng lặp VR 90Hz (<code>SphereCastNonAlloc</code>, xử lý lỗi memory leak Meta ISDK) và làm chế độ test chuột + bàn phím tự bật khi không cắm kính để thử đủ 8 vũ khí và 4 màn Boss."
    ],
    stackText:
      "Unity 6 · URP · OpenXR · XR Interaction Toolkit · VR Fade-Blink · PC Playtest Rig · MaterialPropertyBlock · Supabase · Firebase · Unity Localization",
    gallery: [
      { src: "assets/tran-yeu-viet-su/01_vr_combat.webp", title: "Phòng thủ sa bàn VR (Chùa Vu Lan)", desc: "Chiến đấu trên sa bàn Chùa Vu Lan với các Thần Tướng, đợt quái và hiệu ứng kỹ năng thời gian thực." },
      { src: "assets/tran-yeu-viet-su/02_fps_crossbow_combat.webp", title: "Bắn Nỏ góc nhìn thứ nhất", desc: "Ngắm bắn Nỏ Cây 3D phối hợp cùng đội hình Thần Tướng trực tiếp trong đợt quái." },
      { src: "assets/tran-yeu-viet-su/03_buff_3d_cards.webp", title: "Chọn 3 thẻ Bùa 3D trong trận", desc: "Các thẻ bùa 3D nổi giữa đợt giúp giảm máu/tốc độ quái hoặc tăng độ bền cho tháp." },
      { src: "assets/tran-yeu-viet-su/04_wrist_weapon_wheel.webp", title: "Bảng chọn 8 vũ khí 2 hàng trên cổ tay", desc: "Menu vũ khí VR chia nhóm mặc định và đặc biệt, đi kèm bảng hướng dẫn khắc chế từng loại quái." },
      { src: "assets/tran-yeu-viet-su/05_campaign_royal.webp", title: "Màn chọn ải & Gợi ý khắc chế Boss", desc: "Khung 9-slice hiển thị Boss trấn ải, mẹo khắc chế, lối tắt mua vũ khí và 4 nút chọn màn I–IV." },
      { src: "assets/tran-yeu-viet-su/06_shop_armory.webp", title: "Cửa hàng vũ khí có bộ lọc danh mục", desc: "Kho vũ khí local-first với 3 tab Tất Cả / Vũ Khí / Nâng Cấp và đồng bộ tiền tệ qua Supabase." },
      { src: "assets/tran-yeu-viet-su/07_library_bosses.webp", title: "Thư viện Boss & Quái vật", desc: "Thanh chỉ số và mô tả song ngữ VI/EN cho đủ 4 Boss, 5 quái thường và 5 Thần Tướng." },
      { src: "assets/tran-yeu-viet-su/08_victory_ceremony.webp", title: "Màn chiến thắng 3 sao", desc: "Hiệu ứng hào quang xoay, chấm 1 đến 3 sao theo lượng máu thành trì còn lại và đếm thưởng Hồn Ngọc." }
    ]
  },
  {
    index: "03",
    id: "treasure-diver",
    category: "3d",
    layout: "landscape",
    kicker: "3D Sinh tồn & Khai thác kho báu · 10/2025 – 12/2026",
    title: "Treasure Diver: Deep-Sea Expedition",
    tagline:
      "Game sinh tồn tìm kho báu 3D gồm 12 màn qua 4 vùng biển có sảnh chính 3D trực tiếp, tool render icon 3D trong URP và kỹ năng thoát vây cá mập.",
    links: [
      { label: "Demo YouTube", url: "https://youtu.be/dvkIm3zEfVY", primary: true },
      { label: "Source GitLab", url: "https://gitlab.com/cquyet033/treasurediver", primary: false }
    ],
    specs: [
      { label: "Vai trò", value: "Main Developer" },
      { label: "Engine", value: "Unity 6 (6000.0.26f1) · URP 3D" },
      { label: "Kiến trúc", value: "Runtime Loader · Typed Event Bus" },
      { label: "Gameplay & 3D", value: "4 Vùng biển · Sảnh 3D · HFSM" },
      { label: "Kiểm thử", value: "PlayMode UI, Click & E2E Tests" }
    ],
    highlights: [
      "Phát triển 12 màn qua 4 vùng biển riêng biệt với Oxy và sương mù đổi theo độ sâu, 5 loài cá mập AI dùng UnityHFSM, Hydro-Dash (né hoàn hảo làm chậm thời gian), Bom khói, mạch khí oxy, rương cạy mở kích hoạt truy đuổi và nút trồi lên độc lập.",
      "Thay Reflection bằng lớp khởi tạo dịch vụ và event bus có kiểu rõ ràng; thêm hút vàng không tạo rác (<code>OverlapSphereNonAlloc</code>), sonar chỉ hướng cá mập, âm thanh lọc trầm theo độ sâu, nội tại trang bị, 12 cổ vật và 4 hợp đồng rủi ro.",
      "Dùng chung khung xem thợ lặn 3D nền trong suốt (<code>RenderTexture</code>) cho cả sảnh chính và xưởng đồ; viết tool Editor render 20 icon 3D tách nền, app icon 1024×1024 và 7 ảnh nền ngay trong URP.",
      "Đồng bộ 6 màn UI Toolkit, màn loading và lớp hướng dẫn có PlayMode E2E và click test tự động, tối ưu cảnh 3D bằng LOD, Occlusion Culling, GPU Instancing và SRP Batcher."
    ],
    stackText:
      "Unity 6 · URP 3D · UI Toolkit (9-Slice) · RenderTexture · URP Editor Baking · Cinemachine 3 · UnityHFSM · Âm thanh lọc trầm · PlayMode E2E Tests",
    gallery: [
      { src: "assets/treasurediver/03_gameplay_hud_action.webp", title: "HUD dưới nước, Vòng cảnh báo & Kỹ năng", desc: "Vòng cung cảnh báo cá mập quanh thợ lặn, sương mù theo độ sâu, nút Trồi lên, Hydro-Dash và Bom khói." },
      { src: "assets/treasurediver/01_main_menu_hub.webp", title: "Sảnh chính 3D trực tiếp", desc: "Cảnh san hô 3D render trong URP với thợ lặn 3D mặc đồ thật, thanh trang bị, rương ngày và thẻ chọn màn." },
      { src: "assets/treasurediver/02_dive_gear_workshop.webp", title: "Xưởng đồ lặn, Cổ vật & Hợp đồng", desc: "Bố cục 3 cột gồm khung xem thợ lặn 3D xoay 360°, 20 icon 3D tách nền, 12 cổ vật và nút chọn hợp đồng rủi ro." },
      { src: "assets/treasurediver/04_victory_3star.webp", title: "Tổng kết trích xuất 3 sao", desc: "Bảng kết quả 3 sao vàng, cộng thưởng vàng và 3 nút điều hướng Về sảnh, Chơi lại, Màn tiếp." },
      { src: "assets/treasurediver/05_leaderboard.webp", title: "Bảng xếp hạng thợ lặn", desc: "Hai tab Kỷ lục 1 lượt lặn và Tổng kho báu kèm thanh hiển thị kỷ lục cá nhân." },
      { src: "assets/treasurediver/06_system_settings.webp", title: "Bảng Cài đặt", desc: "Popup cài đặt trên nền mờ vẫn thấy cảnh biển 3D phía sau với 4 công tắc âm thanh, rung và rung camera." }
    ]
  }
];
