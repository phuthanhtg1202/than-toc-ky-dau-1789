"use client";

import { useEffect, useRef, useState } from "react";

const storyPages = [
  {
    milestone: "21.12.1788 → 30.1.1789",
    lunar: "Mậu Thân → Kỷ Dậu",
    kicker: "TRUYỆN MỞ ĐẦU",
    title: "Năm ngày xuyên Tết",
    moment: "Từ Phú Xuân tới Thăng Long",
    text: [
      "Một tin báo khẩn. Một vị vua vừa lên ngôi. Một đoàn quân tiến về phía Bắc khi mọi nhà đang chuẩn bị đón Tết.",
    ],
    image: "/images/quang-trung-cover.png",
    alt: "Vua Quang Trung dẫn đoàn quân Tây Sơn hành quân trong đêm",
    cover: true,
  },
  {
    milestone: "21.12.1788",
    lunar: "24 tháng 11 · Mậu Thân",
    kicker: "TIN KHẨN TỪ THĂNG LONG",
    title: "Không thể chậm một ngày",
    moment: "Nguyễn Huệ nhận tin quân Thanh đã chiếm Thăng Long",
    text: [
      "Tại Phú Xuân, một người lính đưa tin lao qua cổng thành. Thăng Long đã rơi vào tay quân Thanh. Chủ tướng Tôn Sĩ Nghị cho quân đóng thành nhiều đồn, giữ các con đường phía nam kinh thành.",
      "Nguyễn Huệ hiểu rằng mỗi ngày chậm trễ sẽ khiến đối phương củng cố phòng tuyến. Nhưng ông cũng không thể chỉ kéo quân đi thật nhanh. Muốn thắng, toàn bộ chiến dịch phải được chuẩn bị trong khi đang di chuyển.",
      "Mệnh lệnh được truyền đi: tập hợp quân, chuẩn bị voi chiến, lương ăn, người dẫn đường và những đội quân có thể hành động độc lập ở nhiều hướng.",
    ],
    image: "/images/quang-trung-cover.png",
    alt: "Đoàn quân Tây Sơn sẵn sàng lên đường trong đêm",
  },
  {
    milestone: "22.12.1788",
    lunar: "25 tháng 11 · Mậu Thân",
    kicker: "NÚI BÂN · PHÚ XUÂN",
    title: "Nguyễn Huệ lên ngôi",
    moment: "Hoàng đế Quang Trung nhận trách nhiệm trước đất nước",
    text: [
      "Sáng hôm sau, tại núi Bân gần Phú Xuân, Nguyễn Huệ làm lễ lên ngôi hoàng đế, lấy niên hiệu Quang Trung. Buổi lễ không phải để phô trương. Đó là lời khẳng định rằng cuộc tiến quân này mang trách nhiệm bảo vệ quốc gia.",
      "Trước hàng quân, ông nói về những thế hệ đã đứng lên giữ nước. Tiếng đáp của binh sĩ vang dội. Từ khoảnh khắc ấy, vị chủ tướng và đoàn quân cùng hướng về một mục tiêu: giành lại Thăng Long.",
      "Ngay sau lễ lên ngôi, Quang Trung xuất quân. Phía trước là một hành trình dài hàng trăm kilômét giữa mùa đông và những ngày giáp Tết.",
    ],
    image: "/images/phu-xuan-len-ngoi.png",
    alt: "Nguyễn Huệ lên ngôi hoàng đế tại núi Bân",
  },
  {
    milestone: "26.12.1788",
    lunar: "29 tháng 11 · Mậu Thân",
    kicker: "NGHỆ AN",
    title: "Đoàn quân lớn lên trên đường đi",
    moment: "Tuyển thêm quân, tổ chức đội ngũ, chuẩn bị lương thực",
    text: [
      "Chỉ vài ngày sau, đoàn quân tới Nghệ An. Những người lính cũ đứng cạnh các tân binh vừa gia nhập. Họ chưa thể chiến đấu nếu chỉ được phát vũ khí rồi lập tức lên đường.",
      "Quang Trung cho chia đội ngũ, chọn người chỉ huy, luyện cách phối hợp và chuẩn bị lương ăn. Thợ rèn sửa vũ khí. Dân làng góp gạo. Người biết đường giúp đoàn quân tìm lối đi nhanh và an toàn.",
      "Sức mạnh của đoàn quân không chỉ tăng bằng số người. Nó tăng nhờ mỗi người biết mình phải làm gì và tin rằng người bên cạnh cũng sẽ hoàn thành nhiệm vụ.",
    ],
    image: "/images/nghe-an-tuyen-quan.png",
    alt: "Vua Quang Trung tuyển quân và tổ chức lực lượng tại Nghệ An",
  },
  {
    milestone: "15.1.1789",
    lunar: "20 tháng Chạp · Mậu Thân",
    kicker: "TAM ĐIỆP · NINH BÌNH",
    title: "Năm mũi tiến công",
    moment: "Đại quân tới Tam Điệp và hoàn chỉnh kế hoạch",
    text: [
      "Tam Điệp là cánh cửa núi dẫn ra đồng bằng Bắc Bộ. Tại đây, Quang Trung gặp các tướng đang rút quân về giữ nơi hiểm yếu. Ông không trách họ. Việc lùi về đã bảo toàn lực lượng và khiến quân Thanh thêm chủ quan.",
      "Trên tấm bản đồ, một đạo quân sẽ đánh thẳng Ngọc Hồi. Một đạo vòng sang Đống Đa. Hai đạo thủy quân tiến về Hải Dương và Lục Đầu. Một đạo khác chặn quân chạy ở Đầm Mực.",
      "Năm mũi quân khác nhau, nhưng phải xuất hiện đúng lúc như năm ngón tay cùng khép lại. Tốc độ chỉ có ý nghĩa khi đi cùng phối hợp.",
    ],
    image: "/images/tam-diep-chia-quan.png",
    alt: "Quang Trung cùng các tướng bàn kế hoạch năm mũi tiến công tại Tam Điệp",
  },
  {
    milestone: "25.1.1789",
    lunar: "Đêm 30 Tết · Mậu Thân",
    kicker: "GIAO THỪA XUẤT QUÂN",
    title: "Ăn Tết trước, lên đường trong đêm",
    moment: "Chiến dịch giải phóng Thăng Long bắt đầu",
    text: [
      "Quang Trung cho quân ăn Tết trước. Giữa núi rừng Tam Điệp, bữa cơm cuối năm diễn ra nhanh gọn. Ông hẹn ngày mùng 7 sẽ mở tiệc mừng tại Thăng Long.",
      "Đúng giao thừa, khi nhiều đồn quân Thanh đang chuẩn bị nghỉ Tết, năm đạo quân bắt đầu chuyển động. Trung quân vượt Gián Khẩu rồi liên tiếp đánh các đồn tiền tiêu, không để tin tức chạy về Thăng Long.",
      "Đuốc nối đuốc trong sương lạnh. Những người lính thay nhau tiến bước, mang theo lương khô và mệnh lệnh phải đến đúng nơi, đúng giờ. Một chiếc đồng hồ vô hình đã bắt đầu đếm.",
    ],
    image: "/images/hanh-quan-than-toc.png",
    alt: "Đoàn quân Tây Sơn hành quân thần tốc xuyên đêm Tết",
  },
  {
    milestone: "Đêm 28.1.1789",
    lunar: "Mùng 3 Tết · Kỷ Dậu",
    kicker: "ĐỒN HÀ HỒI",
    title: "Tiếng hô trong bóng tối",
    moment: "Một đồn lớn đầu hàng mà không kịp báo tin",
    text: [
      "Hãy tưởng tượng em đang đứng gác trong đồn Hà Hồi. Đêm rất yên. Rồi từ bốn phía, vô số đuốc bỗng sáng lên. Tiếng loa gọi hàng vang qua tường đất.",
      "Một tiếng hô lớn nổi lên. Rồi hàng nghìn tiếng đáp đồng loạt dội lại như sấm. Từ bên trong đồn, không ai biết chính xác quân Tây Sơn đông đến đâu. Chỉ thấy vòng lửa đã khép kín và tiếng người ở khắp mọi hướng.",
      "Bất ngờ về thời điểm, bị bao vây và hoàn toàn mất liên lạc, quân Thanh trong đồn xin hàng. Quang Trung giành được lương thực, vũ khí và tiếp tục tiến quân mà bí mật vẫn được giữ kín.",
    ],
    image: "/images/ha-hoi-bat-ngo.png",
    alt: "Quân Tây Sơn bao vây đồn Hà Hồi bằng ánh đuốc và tiếng hô",
  },
  {
    milestone: "Rạng sáng 30.1.1789",
    lunar: "Mùng 5 Tết · Kỷ Dậu",
    kicker: "TRẬN NGỌC HỒI",
    title: "Bức tường biết tiến lên",
    moment: "Đạo quân chủ lực phá phòng tuyến mạnh nhất phía nam",
    text: [
      "Ngọc Hồi là đồn mạnh, có quân đông và hỏa lực dày. Trong làn khói mờ, các đội cảm tử Tây Sơn khiêng những tấm ván lớn quấn rơm đã nhúng nước. Chúng vừa che người, vừa làm giảm sức của lửa và đạn.",
      "Mỗi tấm che được hai mươi người khiêng, phía sau có hai mươi chiến sĩ mang vũ khí. Họ tiến thành đội hình, sát cánh qua khói. Quang Trung cưỡi voi trực tiếp đốc chiến.",
      "Khi tới gần, các tấm che được hạ xuống. Quân Tây Sơn đồng loạt xông lên. Phòng tuyến Ngọc Hồi vỡ; cùng lúc, mũi quân phía Đống Đa đánh vào sau lưng hệ thống phòng thủ của quân Thanh.",
    ],
    image: "/images/ngoc-hoi-khien-rom.png",
    alt: "Đội quân Tây Sơn dùng ván quấn rơm ướt tiến vào đồn Ngọc Hồi",
  },
  {
    milestone: "Trưa 30.1.1789",
    lunar: "Mùng 5 Tết · Kỷ Dậu",
    kicker: "THĂNG LONG",
    title: "Lời hẹn thành sự thật",
    moment: "Quang Trung tiến vào kinh thành đã được giải phóng",
    text: [
      "Ở phía tây nam, đạo quân đánh Đống Đa đã làm tan rã cánh quân của Sầm Nghi Đống rồi tiến thẳng về đại bản doanh. Tôn Sĩ Nghị hoảng hốt rút chạy. Các phòng tuyến không còn đủ thời gian để cứu nhau.",
      "Đến trưa mùng 5 Tết, Quang Trung dẫn đại quân vào Thăng Long. Áo chiến bào của ông sạm khói, nhưng lời hẹn trước quân sĩ đã thành sự thật sớm hơn dự kiến.",
      "Chiến thắng giữ vững nền độc lập và cho thấy một bài học còn nguyên giá trị: người lãnh đạo giỏi không chỉ đi nhanh. Họ nhìn rõ thời cơ, tổ chức con người và khiến nhiều lực lượng cùng hành động như một.",
    ],
    image: "/images/thang-long-chien-thang.png",
    alt: "Vua Quang Trung và quân Tây Sơn tiến vào Thăng Long trong niềm vui chiến thắng",
  },
];

type StoryBookProps = { onFinish: () => void };

export default function StoryBook({ onFinish }: StoryBookProps) {
  const [page, setPage] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [direction, setDirection] = useState<"next" | "back">("next");
  const [drumPlaying, setDrumPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const current = storyPages[page];

  const go = (target: number) => {
    const next = Math.max(0, Math.min(storyPages.length - 1, target));
    if (next === page) return;
    setDirection(next > page ? "next" : "back");
    setRevealed(false);
    setPage(next);
  };

  const advance = () => {
    if (current.cover) go(1);
    else if (!revealed) setRevealed(true);
    else if (page === storyPages.length - 1) onFinish();
    else go(page + 1);
  };

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.matches("button, a")) return;
      if (event.key === "ArrowRight" || event.key === " ") {
        event.preventDefault();
        advance();
      }
      if (event.key === "ArrowLeft") go(page - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const playDrum = async () => {
    if (!audioRef.current) return;
    audioRef.current.currentTime = 0;
    setDrumPlaying(true);
    try { await audioRef.current.play(); } catch { setDrumPlaying(false); }
  };

  return (
    <main className={`story-shell ${drumPlaying ? "drum-active" : ""}`}>
      <audio ref={audioRef} src="/audio/trong-tran-hao-hung.mp3" onEnded={() => setDrumPlaying(false)} />
      <header className="story-topbar">
        <button className="story-brand" onClick={() => go(0)}><span>1789</span><b>Thần tốc Kỷ Dậu</b></button>
        <div className="story-progress" aria-label={`Trang ${page + 1} trên ${storyPages.length}`}>
          {storyPages.map((_, index) => (
            <button key={index} className={index === page ? "active" : index < page ? "seen" : ""} onClick={() => go(index)} aria-label={`Đi tới trang ${index + 1}`} />
          ))}
        </div>
        <div className="story-tools">
          <button className={drumPlaying ? "playing" : ""} onClick={playDrum}>● Trống xuất quân</button>
          <a href="/teacher" target="_blank" rel="noreferrer">Kế hoạch GV</a>
        </div>
      </header>

      <section className="storybook-stage">
        <article key={page} className={`story-page ${current.cover ? "story-cover" : ""} ${revealed ? "revealed" : "image-only"} turn-${direction}`} onClick={() => !current.cover && !revealed && setRevealed(true)}>
          <img src={current.image} alt={current.alt} />
          <div className="story-vignette" />
          <div className="time-monument">
            <span>{current.lunar}</span>
            <strong>{current.milestone}</strong>
            <em>{current.moment}</em>
          </div>

          {current.cover ? (
            <div className="cover-copy">
              <p>{current.kicker}</p>
              <h1>{current.title}</h1>
              <blockquote>“Một chiến dịch chạy đua với thời gian.”</blockquote>
              <button onClick={() => go(1)}>Mở truyện <span>→</span></button>
            </div>
          ) : (
            <aside className="story-panel" aria-hidden={!revealed}>
              <div className="story-panel-content">
                <span className="story-kicker">{current.kicker}</span>
                <h1>{current.title}</h1>
                <div className="story-body">{current.text.map((p) => <p key={p}>{p}</p>)}</div>
                <small>Trang {page} / {storyPages.length - 1}</small>
              </div>
              <nav className="story-controls">
                <button onClick={() => go(page - 1)}>← Trang trước</button>
                <button onClick={advance}>{page === storyPages.length - 1 ? "Kết thúc truyện · Vào bài học →" : "Lật trang →"}</button>
              </nav>
            </aside>
          )}
        </article>

        {!current.cover && !revealed && (
          <button className="reveal-button" onClick={() => setRevealed(true)}>
            <small>QUAN SÁT TOÀN CẢNH</small><b>Hiện lời kể →</b>
          </button>
        )}

        {(current.cover || !revealed) && (
          <p className="story-hint">{current.cover ? "Bấm Mở truyện để bắt đầu" : "Nhìn kỹ bức tranh. Bấm thêm một lần để nghe chuyện."}</p>
        )}
      </section>
    </main>
  );
}
