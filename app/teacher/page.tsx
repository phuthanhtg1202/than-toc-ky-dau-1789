import Link from "next/link";

const agenda = [
  ["0–4'", "Mở mật lệnh", "Tắt đèn nhẹ. Phát trống. Chỉ hỏi: “Một đội quân có thể đi nhanh đến mức nào?” Không giảng trước."],
  ["4–18'", "Kể truyện toàn màn hình", "Mỗi trang: giữ nguyên ảnh 8–10 giây → mời trẻ nói một chi tiết → bấm hiện lời kể → đọc diễn cảm. Nhấn thật rõ cột mốc lớn."],
  ["18–25'", "Hồ sơ sự kiện", "Đi qua 4 slide key facts. Cho cả lớp dùng tay biểu diễn số 5 khi gặp “5 ngày” và “5 mũi”."],
  ["25–33'", "Chạy đồng hồ chiến dịch", "Chạy hoạt ảnh Phú Xuân → Thăng Long. Dừng ở Tam Điệp hỏi: “Nếu em là Quang Trung, em chia quân hay đi chung?”"],
  ["33–39'", "Nhập vai quân Thanh", "Cho lớp im lặng như lính gác Hà Hồi. Mỗi lần bấm chuyển cảnh, hỏi: “Em biết gì? Em chưa biết gì?”"],
  ["39–46'", "Hai thử thách chiến thuật", "Cả lớp tạo tiếng hô Hà Hồi; sau đó điều khiển đội hình khiên rơm ở Ngọc Hồi. Kết luận bằng từ khóa BẤT NGỜ và PHỐI HỢP."],
  ["46–51'", "Xòe năm ngón", "Chia lớp thành 5 nhóm. Mỗi nhóm mở một mũi tiến công, đọc tên điểm đến và giơ một ngón tay. Cả lớp khép bàn tay cùng lúc."],
  ["51–55'", "Phim ngắn", "Mở clip VTV, xem 00:00–02:00 (hoặc toàn bộ nếu clip ngắn hơn). Dừng hỏi: “Lễ hội hôm nay giữ lại ký ức nào của mùng 5 Tết?”"],
  ["55–60'", "Mật mã chiến thắng", "Chơi xếp mốc thời gian. Exit ticket: mỗi em nói một quyết định của Quang Trung mà em khâm phục và giải thích bằng một câu."],
];

const storyPrompts = [
  ["21.12", "Em thấy dấu hiệu nào cho biết tình thế rất gấp?"],
  ["22.12", "Vì sao lên ngôi trước khi xuất quân lại quan trọng?"],
  ["26.12", "Một đoàn quân mới tuyển cần thêm điều gì ngoài vũ khí?"],
  ["15.1", "Tại sao năm mũi phải biết việc của nhau?"],
  ["25.1", "Xuất quân vào giao thừa tạo ra lợi thế gì?"],
  ["28.1", "Nếu ở trong đồn, em nhìn thấy gì nhưng không biết gì?"],
  ["30.1 sáng", "Rơm ướt và ván lớn giải quyết vấn đề nào?"],
  ["30.1 trưa", "Chiến thắng này thuộc về riêng nhà vua không? Vì sao?"],
];

export default function TeacherPlan() {
  return (
    <main className="teacher-shell">
      <header className="teacher-hero">
        <div><span>GIÁO ÁN 60 PHÚT · LESSON 2</span><h1>Thần tốc<br />Kỷ Dậu 1789</h1><p>Chiến thắng Ngọc Hồi – Đống Đa · Vua Quang Trung</p></div>
        <aside><b>Mục tiêu cảm xúc</b><p>Trẻ thấy lịch sử là một chuỗi quyết định căng thẳng của con người thật — và tự hào về trí tuệ tổ chức, lòng dũng cảm, tinh thần đoàn kết của cha ông.</p><Link href="/">Mở bài trình chiếu →</Link></aside>
      </header>

      <section className="teacher-goals">
        <article><span>01</span><b>Nhớ mốc</b><p>Mùng 5 Tết Kỷ Dậu 1789 · 30.1.1789.</p></article>
        <article><span>02</span><b>Kể lại</b><p>Lên ngôi → tuyển quân → Tam Điệp → Hà Hồi → Ngọc Hồi–Đống Đa.</p></article>
        <article><span>03</span><b>Giải thích</b><p>Tốc độ, bất ngờ và phối hợp tạo nên chiến thắng.</p></article>
        <article><span>04</span><b>Tự hào</b><p>Gọi tên đóng góp của lãnh đạo, binh sĩ và nhân dân.</p></article>
      </section>

      <section className="teacher-section">
        <div className="teacher-title"><span>A</span><div><small>KỊCH BẢN TRÊN LỚP</small><h2>60 phút, từng nhịp rõ ràng</h2></div></div>
        <div className="agenda-grid">{agenda.map(([time,title,note]) => <article key={time}><time>{time}</time><div><h3>{title}</h3><p>{note}</p></div></article>)}</div>
      </section>

      <section className="teacher-section story-cues">
        <div className="teacher-title"><span>B</span><div><small>LỜI DẪN TRUYỆN</small><h2>Ảnh trước — câu hỏi — lời kể sau</h2></div></div>
        <p className="teacher-lead">Đừng bấm hiện chữ ngay. Mười giây quan sát im lặng khiến bức tranh trở thành “bằng chứng” để trẻ tự khám phá.</p>
        <div className="cue-grid">{storyPrompts.map(([date,prompt]) => <article key={date}><b>{date}</b><p>{prompt}</p></article>)}</div>
      </section>

      <section className="teacher-section teacher-script">
        <div className="teacher-title"><span>C</span><div><small>CÂU CHUYỆN CẦN NHẤN</small><h2>Ba điều trẻ nên mang về</h2></div></div>
        <div className="script-grid">
          <article><b>TỐC ĐỘ CÓ TỔ CHỨC</b><p>Đừng nói “đi từ Huế ra Hà Nội trong 5 ngày”. Năm ngày là giai đoạn tiến công từ đêm 30 Tết đến trưa mùng 5. Trước đó là hơn một tháng vừa hành quân, tuyển quân, chuẩn bị và lập kế hoạch.</p></article>
          <article><b>BẤT NGỜ CÓ CHỦ ĐÍCH</b><p>Quân Tây Sơn giữ kín tin tức, xuất quân xuyên Tết, bao vây Hà Hồi bằng âm thanh và ánh sáng, rồi dùng đội hình che chắn ở Ngọc Hồi.</p></article>
          <article><b>CHIẾN THẮNG CỦA NHIỀU NGƯỜI</b><p>Quang Trung là người lãnh đạo trung tâm; các tướng chỉ huy nhiều hướng; binh sĩ, tân binh và nhân dân cùng tạo nên tốc độ, lương thực, đường đi và sức mạnh tinh thần.</p></article>
        </div>
      </section>

      <section className="teacher-section">
        <div className="teacher-title"><span>D</span><div><small>PHIM & ÂM THANH</small><h2>Dùng ngắn, đúng lúc</h2></div></div>
        <div className="media-grid">
          <article><h3>Clip VTV</h3><p><b>Xem:</b> 00:00–02:00, sau hoạt động “xòe năm ngón”. Nếu clip ngắn hơn 2 phút, xem toàn bộ.</p><p><b>Dừng hỏi:</b> “Tượng đài, trống hội và mùng 5 Tết giúp người hôm nay nhớ điều gì?”</p><a href="https://vtv.vn/video/ky-niem-235-nam-chien-thang-ngoc-hoi-dong-da-13-02-2024-662821.htm" target="_blank" rel="noreferrer">Mở clip VTV ↗</a></article>
          <article><h3>Trống trận</h3><p>Dùng ở ba điểm: mở bài, tiếng hô Hà Hồi, và khi hiện ba mật mã cuối. Âm lượng vừa phải; báo trước nếu lớp có trẻ nhạy cảm âm thanh.</p><p><b>Nguồn âm:</b> Mixkit, tệp đã được tải kèm để bài vẫn chạy khi mất mạng.</p></article>
        </div>
      </section>

      <section className="teacher-section">
        <div className="teacher-title"><span>E</span><div><small>KIỂM TRA NHANH</small><h2>Không cần bài kiểm tra giấy</h2></div></div>
        <ol className="check-list"><li>“Mùng 5 Tết Kỷ Dậu tương ứng ngày nào?” <b>30.1.1789</b></li><li>“Tại sao Hà Hồi bị bất ngờ?” <b>Bí mật, bao vây, sức ép âm thanh.</b></li><li>“Ván quấn rơm ướt giúp gì ở Ngọc Hồi?” <b>Che chắn đội hình khi áp sát.</b></li><li>“Ba mật mã chiến thắng?” <b>Tốc độ · bất ngờ · phối hợp.</b></li></ol>
      </section>

      <section className="teacher-section source-section">
        <div className="teacher-title"><span>F</span><div><small>NGUỒN ĐỐI CHIẾU</small><h2>Mốc sử dùng trong bài</h2></div></div>
        <ul>
          <li><a href="https://sknc.qdnd.vn/nguyet-san-su-kien-va-nhan-chung-xuan-ky-hoi-2019/chien-dich-xoe-5-ngon-cua-hoang-de-quang-trung-trong-tet-ky-dau-501266" target="_blank" rel="noreferrer">QĐND — Chiến dịch “xòe 5 ngón”</a>: Tam Điệp 15.1; mở chiến dịch 25.1; năm hướng tiến công.</li>
          <li><a href="https://www.qdnd.vn/quoc-phong-an-ninh/nghe-thuat-quan-su-vn/chien-thang-dong-da-thang-long-dau-xuan-ky-dau-1789-764936" target="_blank" rel="noreferrer">QĐND — Chiến thắng Đống Đa–Thăng Long</a>: Đống Đa đêm mùng 4; Thăng Long trưa mùng 5.</li>
          <li><a href="https://baotanglichsu.vn/vi/Articles/3096/12071/cuoc-tan-cong-than-toc-nhat-lich-su-viet.html" target="_blank" rel="noreferrer">Bảo tàng Lịch sử Quốc gia — Cuộc tấn công thần tốc</a>: lên ngôi, Nghệ An, Hà Hồi và đội hình ván quấn rơm ướt tại Ngọc Hồi.</li>
          <li><a href="https://baotanglichsu.vn/VI/Articles/3098/18643/djo-djoc-djong-hau-djang-tien-djong.html" target="_blank" rel="noreferrer">Bảo tàng Lịch sử Quốc gia — Đô đốc Đặng Tiến Đông</a>: mũi đánh Đống Đa trong kế hoạch chung.</li>
        </ul>
        <p className="source-note"><b>Lưu ý sử liệu:</b> một số tài liệu ghi khác nhau về tên người chỉ huy mũi Đống Đa (Đô đốc Long/Đông, Đặng Tiến Đông) và thời điểm đoàn chủ lực vào Thăng Long. Slide dùng cách ghi “Đô đốc Long/Đông” và mốc trưa mùng 5 theo bài tổng hợp QĐND năm 2024; giáo viên có thể dùng chính sự khác biệt này để giới thiệu rằng sử học luôn cần đối chiếu nguồn.</p>
      </section>
    </main>
  );
}
