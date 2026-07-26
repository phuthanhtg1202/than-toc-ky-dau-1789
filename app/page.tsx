"use client";

import { useEffect, useRef, useState } from "react";
import StoryBook from "./StoryBook";

const TOTAL_SLIDES = 13;

const routeStops = [
  { date: "22.12", place: "Phú Xuân", note: "Lên ngôi · xuất quân", image: "/images/phu-xuan-len-ngoi.png", alt: "Nguyễn Huệ lên ngôi Hoàng đế tại Phú Xuân" },
  { date: "26.12", place: "Nghệ An", note: "Tuyển quân", image: "/images/nghe-an-tuyen-quan.png", alt: "Quang Trung tuyển thêm quân tại Nghệ An" },
  { date: "15.1", place: "Tam Điệp", note: "Chia 5 đạo", image: "/images/tam-diep-chia-quan.png", alt: "Các tướng Tây Sơn chia quân thành năm đạo tại Tam Điệp" },
  { date: "25.1", place: "Gián Khẩu", note: "Giao thừa tiến công", image: "/images/hanh-quan-than-toc.png", alt: "Đại quân Tây Sơn hành quân trong đêm giao thừa" },
  { date: "28.1", place: "Hà Hồi", note: "Bao vây · gọi hàng", image: "/images/ha-hoi-bat-ngo.png", alt: "Quân Tây Sơn bất ngờ bao vây đồn Hà Hồi" },
  { date: "30.1", place: "Thăng Long", note: "Toàn thắng", image: "/images/thang-long-chien-thang.png", alt: "Quân Tây Sơn tiến vào Thăng Long trong chiến thắng" },
];

const enemyPhases = [
  { time: "Đêm mùng 3", title: "Đồn Hà Hồi rất yên", text: "Lính gác nghĩ đại quân Tây Sơn vẫn còn xa.", tag: "CHỦ QUAN", image: "/images/ha-hoi-bat-ngo.png" },
  { time: "+ 1 nhịp trống", title: "Đuốc sáng bốn phía", text: "Không biết đối phương đến từ khi nào — và đông bao nhiêu.", tag: "MẤT THÔNG TIN", image: "/images/ha-hoi-bat-ngo.png" },
  { time: "Rạng sáng mùng 5", title: "Khói phủ Ngọc Hồi", text: "Những bức ván quấn rơm ướt vẫn tiến lên qua hỏa lực.", tag: "BỊ BẤT NGỜ", image: "/images/ngoc-hoi-khien-rom.png" },
  { time: "Cùng lúc", title: "Đống Đa bị đánh sau lưng", text: "Các đồn không kịp cứu nhau. Thế phòng thủ vỡ thành từng mảnh.", tag: "MẤT PHỐI HỢP", image: "/images/thang-long-chien-thang.png" },
];

const fiveDirections = [
  ["Trung quân", "Quang Trung", "Ngọc Hồi"],
  ["Tả quân 1", "Đô đốc Bảo", "Đầm Mực"],
  ["Tả quân 2", "Đô đốc Long/Đông", "Đống Đa"],
  ["Thủy quân", "Đô đốc Tuyết", "Hải Dương"],
  ["Thủy quân", "Đô đốc Lộc", "Lục Đầu"],
];

const timelineChoices = [
  { label: "Lên ngôi", date: "22.12", fullDate: "22.12.1788", place: "PHÚ XUÂN", moment: "Lên ngôi Hoàng đế · xuất quân ra Bắc", panel: "right", image: "/images/phu-xuan-len-ngoi.png", alt: "Nguyễn Huệ lên ngôi Hoàng đế tại Phú Xuân" },
  { label: "Tuyển quân", date: "26.12", fullDate: "26.12.1788", place: "NGHỆ AN", moment: "Tuyển thêm quân · duyệt binh", panel: "right", image: "/images/nghe-an-tuyen-quan.png", alt: "Quang Trung tuyển thêm quân ở Nghệ An" },
  { label: "Tới Tam Điệp", date: "15.1", fullDate: "15.1.1789", place: "TAM ĐIỆP", moment: "Hội quân · chia thành năm đạo", panel: "left", image: "/images/tam-diep-chia-quan.png", alt: "Các tướng Tây Sơn hội quân và chia năm đạo tại Tam Điệp" },
  { label: "Mở chiến dịch", date: "25.1", fullDate: "25.1.1789", place: "HÀ HỒI – NGỌC HỒI", moment: "Đêm 30 Tết · bất ngờ tiến công", panel: "right", image: "/images/hanh-quan-than-toc.png", alt: "Đại quân Tây Sơn mở cuộc tiến công trong đêm Tết" },
  { label: "Toàn thắng", date: "30.1", fullDate: "30.1.1789", place: "THĂNG LONG", moment: "Trưa mùng 5 Tết · đại quân tiến vào thành", panel: "right", image: "/images/thang-long-chien-thang.png", alt: "Quân Tây Sơn tiến vào Thăng Long trong chiến thắng" },
];

export default function LessonDeck() {
  const [storyDone, setStoryDone] = useState(false);
  const [lessonStarted, setLessonStarted] = useState(false);
  const [slide, setSlide] = useState(0);
  const [army, setArmy] = useState<"tay-son" | "thanh" | null>(null);
  const [heroOpen, setHeroOpen] = useState(false);
  const [impact, setImpact] = useState(0);
  const [route, setRoute] = useState(0);
  const [routePlaying, setRoutePlaying] = useState(false);
  const [enemy, setEnemy] = useState(0);
  const [echo, setEcho] = useState(0);
  const [shield, setShield] = useState(0);
  const [directions, setDirections] = useState<number[]>([]);
  const [timeline, setTimeline] = useState<number[]>([]);
  const [timelineFocus, setTimelineFocus] = useState(0);
  const [drumPlaying, setDrumPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const go = (target: number) => setSlide(Math.max(0, Math.min(TOTAL_SLIDES - 1, target)));

  useEffect(() => {
    if (!storyDone || !lessonStarted) return;
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.matches("button, a, input")) return;
      if (event.key === "ArrowRight" || event.key === " ") go(slide + 1);
      if (event.key === "ArrowLeft") go(slide - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [slide, storyDone, lessonStarted]);

  useEffect(() => {
    if (!routePlaying || slide !== 5) return;
    const timer = window.setTimeout(() => {
      if (route >= routeStops.length - 1) setRoutePlaying(false);
      else setRoute((value) => value + 1);
    }, 1800);
    return () => window.clearTimeout(timer);
  }, [routePlaying, route, slide]);

  const playDrum = async () => {
    if (!audioRef.current) return;
    audioRef.current.currentTime = 0;
    setDrumPlaying(true);
    try { await audioRef.current.play(); } catch { setDrumPlaying(false); }
  };

  const toggleDirection = (index: number) => {
    setDirections((items) => items.includes(index) ? items.filter((item) => item !== index) : [...items, index]);
  };

  const chooseTimeline = (index: number) => {
    setTimelineFocus(index);
    if (timeline.includes(index)) return;
    if (index === timeline.length) setTimeline((items) => [...items, index]);
    else setTimeline([]);
  };

  const replayStory = () => {
    setStoryDone(false);
    setLessonStarted(false);
    setSlide(0);
  };

  if (!storyDone) return <StoryBook onFinish={() => { setStoryDone(true); setLessonStarted(false); }} />;

  if (!lessonStarted) return (
    <main className="lesson-gateway">
      <img src="/images/hanh-quan-than-toc.png" alt="Đoàn quân Tây Sơn hành quân thần tốc trong đêm Tết" />
      <div className="gateway-scrim" />
      <header className="gateway-topbar">
        <div className="gateway-brand"><span>1789</span><b>Ngọc Hồi – Đống Đa</b></div>
        <a href="/teacher" target="_blank" rel="noreferrer">Kế hoạch GV</a>
      </header>
      <section className="gateway-content">
        <span className="slide-kicker">PHẦN 2 · BÀI HỌC TƯƠNG TÁC</span>
        <h1>Từ câu chuyện<br />đến <em>mật mã chiến thắng</em></h1>
        <div className="gateway-missions">
          <article><strong>01</strong><div><b>Hồ sơ chiến dịch</b><p>Khi nào? Ai? Vì sao quan trọng?</p></div></article>
          <article><strong>02</strong><div><b>Giải mã thần tốc</b><p>Tuyển quân · năm mũi · bất ngờ</p></div></article>
          <article><strong>03</strong><div><b>Thử tài chỉ huy</b><p>Tuyến đường · nhập vai · mô phỏng</p></div></article>
        </div>
        <div className="gateway-actions">
          <button onClick={replayStory}>← Đọc lại truyện</button>
          <button onClick={() => { setSlide(1); setLessonStarted(true); }}>Bắt đầu bài học →</button>
          <small>12 hoạt động · khoảng 30 phút</small>
        </div>
      </section>
    </main>
  );

  return (
    <main className={`deck-shell ${drumPlaying ? "drum-active" : ""}`}>
      <audio ref={audioRef} src="/audio/trong-tran-hao-hung.mp3" onEnded={() => setDrumPlaying(false)} />
      <header className="deck-topbar">
        <button className="deck-brand" onClick={() => go(0)}><span>1789</span><b>Ngọc Hồi – Đống Đa</b></button>
        <div className="deck-progress" aria-label={`Slide ${slide + 1} trên ${TOTAL_SLIDES}`}>
          {Array.from({ length: TOTAL_SLIDES }).map((_, index) => <button key={index} className={index === slide ? "active" : index < slide ? "seen" : ""} onClick={() => go(index)} />)}
        </div>
        <div className="deck-tools">
          <button onClick={replayStory}>Đọc truyện</button>
          <button className={drumPlaying ? "playing" : ""} onClick={playDrum}>● Trống trận</button>
          <a href="/teacher" target="_blank" rel="noreferrer">Kế hoạch GV</a>
        </div>
      </header>

      <div className="slide-stage" aria-live="polite">
        {slide === 0 && (
          <section className="lesson-slide deck-cover">
            <img className="slide-image" src="/images/quang-trung-cover.png" alt="Quang Trung dẫn quân hành quân thần tốc" />
            <div className="slide-scrim cover-scrim" />
            <div className="deck-cover-copy">
              <span className="slide-kicker">CHIẾN THẮNG NGỌC HỒI – ĐỐNG ĐA</span>
              <h1>Thần tốc<br /><em>Kỷ Dậu</em></h1>
              <p>5 ngày xuyên Tết · 5 mũi tiến công</p>
              <div><button onClick={playDrum}>● Nghe trống</button><button onClick={() => go(1)}>Bắt đầu bài học →</button></div>
            </div>
          </section>
        )}

        {slide === 1 && (
          <section className="lesson-slide date-slide">
            <img className="slide-image" src="/images/hanh-quan-than-toc.png" alt="Quân Tây Sơn hành quân trong đêm" />
            <div className="slide-scrim dark-scrim" />
            <div className="date-layout">
              <span className="slide-kicker">KEY FACT · 01</span>
              <h1><small>Đêm 30 Tết → trưa mùng 5</small><strong>5 NGÀY</strong></h1>
              <div className="fact-rail"><b>25.1.1789</b><i>Tiến công</i><span>→</span><b>30.1.1789</b><i>Thăng Long</i></div>
              <p>“Thần tốc” là giai đoạn tiến công quyết định — không phải toàn bộ đường từ Phú Xuân.</p>
            </div>
          </section>
        )}

        {slide === 2 && (
          <section className="lesson-slide sides-slide">
            <img className="slide-image" src="/images/tam-diep-chia-quan.png" alt="Các tướng Tây Sơn bàn kế hoạch" />
            <div className="slide-scrim dark-scrim" />
            <div className="slide-heading"><span className="slide-kicker">KEY FACT · 02</span><h1>Ai đối đầu?</h1><p>Chạm vào từng phía.</p></div>
            <div className="side-cards">
              <button className={`side-card tay-son ${army === "tay-son" ? "open" : ""}`} onClick={() => setArmy(army === "tay-son" ? null : "tay-son")}>
                <small>BẢO VỆ ĐẤT NƯỚC</small><h2>Quân Tây Sơn</h2><b>Quang Trung</b><div><span>Ngô Văn Sở</span><span>Phan Văn Lân</span><span>Đô đốc Bảo</span><span>Đô đốc Long/Đông</span></div>
              </button>
              <span className="versus">ĐỐI<br />ĐẦU</span>
              <button className={`side-card qing ${army === "thanh" ? "open" : ""}`} onClick={() => setArmy(army === "thanh" ? null : "thanh")}>
                <small>QUÂN THANH XÂM LƯỢC</small><h2>Hệ thống đồn trại</h2><b>Tôn Sĩ Nghị</b><div><span>Hứa Thế Hanh</span><span>Sầm Nghi Đống</span><span>Ngọc Hồi</span><span>Đống Đa</span></div>
              </button>
            </div>
          </section>
        )}

        {slide === 3 && (
          <section className="lesson-slide hero-slide">
            <img className="slide-image" src="/images/phu-xuan-len-ngoi.png" alt="Hoàng đế Quang Trung trước ba quân" />
            <div className="slide-scrim hero-scrim" />
            <div className="hero-copy">
              <span className="slide-kicker">NGƯỜI HÙNG TRUNG TÂM · 03</span>
              <h1>Quang<br />Trung</h1>
              <p>Nguyễn Huệ · 1753–1792</p>
              <button onClick={() => setHeroOpen(!heroOpen)}>{heroOpen ? "Thu gọn" : "Mở hồ sơ →"}</button>
              <div className={`hero-traits ${heroOpen ? "open" : ""}`}><b>Nhìn thời cơ</b><b>Điều quân nhanh</b><b>Chia 5 hướng</b><b>Trực tiếp chỉ huy</b></div>
            </div>
          </section>
        )}

        {slide === 4 && (
          <section className="lesson-slide impact-slide">
            <img className="slide-image" src="/images/thang-long-chien-thang.png" alt="Quân Tây Sơn vào Thăng Long" />
            <div className="slide-scrim dark-scrim" />
            <div className="slide-heading"><span className="slide-kicker">VÌ SAO QUAN TRỌNG? · 04</span><h1>Một chiến thắng,<br />ba ý nghĩa</h1></div>
            <div className="impact-tabs">
              {[['Giữ độc lập','Đánh bại cuộc xâm lược của quân Thanh.'],['Giải phóng Thăng Long','Kết thúc hệ thống chiếm đóng ở Bắc Hà.'],['Bài học lãnh đạo','Tốc độ + bất ngờ + phối hợp.']].map((item,index) => <button key={item[0]} className={impact === index ? "active" : ""} onClick={() => setImpact(index)}><span>0{index+1}</span><b>{item[0]}</b><p>{item[1]}</p></button>)}
            </div>
          </section>
        )}

        {slide === 5 && (
          <section className="lesson-slide route-slide">
            <img key={routeStops[route].image} className="slide-image route-image" src={routeStops[route].image} alt={routeStops[route].alt} />
            <div className="route-map-bg" />
            <div className="slide-heading"><span className="slide-kicker">MÔ PHỎNG · ĐƯỜNG HÀNH QUÂN</span><h1>Chạy đồng hồ chiến dịch</h1></div>
            <div className="route-line">
              {routeStops.map((stop,index) => <button key={stop.place} className={`${index <= route ? "reached" : ""} ${index === route ? "current" : ""}`} onClick={() => {setRoute(index);setRoutePlaying(false);}}><i>{index === route ? "♞" : "●"}</i><b>{stop.place}</b><span>{stop.date}</span></button>)}
            </div>
            <div className="route-console" aria-live="polite">
              <div><small>MỐC {route + 1}/{routeStops.length}</small><strong>{routeStops[route].date}</strong><b>{routeStops[route].place}</b><span>{routeStops[route].note}</span></div>
              <button onClick={() => { if (route === routeStops.length - 1) setRoute(0); setRoutePlaying(true); }}>{routePlaying ? "Đang hành quân…" : route === routeStops.length - 1 ? "Chạy lại ↻" : "Xuất quân →"}</button>
            </div>
          </section>
        )}

        {slide === 6 && (
          <section className={`lesson-slide enemy-slide enemy-${enemy}`}>
            <img className="slide-image" src={enemyPhases[enemy].image} alt="Góc nhìn từ phòng tuyến quân Thanh" />
            <div className="slide-scrim enemy-scrim" />
            <div className="enemy-hud">
              <span className="slide-kicker">NHẬP VAI · MỘT LÍNH THANH</span>
              <div className="enemy-clock">{enemyPhases[enemy].time}</div>
              <strong className="warning">{enemyPhases[enemy].tag}</strong>
              <h1>{enemyPhases[enemy].title}</h1>
              <p>{enemyPhases[enemy].text}</p>
              <div className="enemy-controls"><button disabled={enemy === 0} onClick={() => setEnemy(enemy - 1)}>←</button><span>{enemy + 1} / {enemyPhases.length}</span><button onClick={() => setEnemy((enemy + 1) % enemyPhases.length)}>Thấy gì tiếp? →</button></div>
            </div>
            <div className="scanlines" />
          </section>
        )}

        {slide === 7 && (
          <section className={`lesson-slide echo-slide echo-${echo}`}>
            <img className="slide-image" src="/images/ha-hoi-bat-ngo.png" alt="Vòng vây bằng đuốc quanh đồn Hà Hồi" />
            <div className="slide-scrim dark-scrim" />
            <div className="echo-copy">
              <span className="slide-kicker">THỬ THÁCH · HÀ HỒI</span><h1>Một tiếng gọi.<br />Cả núi rừng đáp lại.</h1>
              <div className="echo-meter">{[1,2,3,4].map((n) => <i key={n} className={echo >= n ? "lit" : ""} />)}</div>
              <button onClick={() => { setEcho((echo + 1) % 5); playDrum(); }}>{echo === 4 ? "Đồn xin hàng · Làm lại ↻" : "Đánh trống + hô vang"}</button>
              <p>{echo < 4 ? `Sức ép tâm lý: ${echo}/4` : "Bất ngờ + bao vây + âm thanh = đối phương mất ý chí chống cự"}</p>
            </div>
          </section>
        )}

        {slide === 8 && (
          <section className={`lesson-slide shield-slide shield-${shield}`}>
            <img className="slide-image" src="/images/ngoc-hoi-khien-rom.png" alt="Đội hình khiên rơm ướt tiến vào Ngọc Hồi" />
            <div className="smoke-layer" />
            <div className="slide-scrim shield-scrim" />
            <div className="shield-ui">
              <span className="slide-kicker">MÔ PHỎNG · NGỌC HỒI</span><h1>Đưa đội hình qua màn khói</h1>
              <div className="shield-progress"><i style={{width:`${shield * 25}%`}} /></div>
              <div className="shield-status"><strong>{shield === 0 ? "CHỜ LỆNH" : shield < 4 ? `TIẾN ${shield}/4` : "PHÁ TUYẾN"}</strong><span>{shield < 2 ? "Rơm ướt giảm lửa" : shield < 4 ? "Ván lớn che đội hình" : "Hạ ván · đồng loạt xung phong"}</span></div>
              <button onClick={() => setShield((shield + 1) % 5)}>{shield === 4 ? "Mô phỏng lại ↻" : "Tiến một nhịp →"}</button>
            </div>
          </section>
        )}

        {slide === 9 && (
          <section className="lesson-slide directions-slide">
            <div className="directions-bg" />
            <div className="slide-heading"><span className="slide-kicker">CHIẾN THUẬT · XÒE NĂM NGÓN</span><h1>Không cho đối phương kịp cứu nhau</h1><p>Chạm mở đủ 5 mũi.</p></div>
            <div className="direction-hand">
              {fiveDirections.map((item,index) => <button key={item[1]} className={directions.includes(index) ? "open" : ""} onClick={() => toggleDirection(index)}><span>0{index+1}</span><b>{item[0]}</b><small>{directions.includes(index) ? `${item[1]} → ${item[2]}` : "Chạm để mở"}</small></button>)}
            </div>
            <div className={`coordination-result ${directions.length === 5 ? "show" : ""}`}>5 hướng · 1 thời điểm · 1 mục tiêu</div>
          </section>
        )}

        {slide === 10 && (
          <section className="lesson-slide timeline-slide">
            <img
              key={timelineChoices[timelineFocus].image}
              className="slide-image timeline-image"
              src={timelineChoices[timelineFocus].image}
              alt={timelineChoices[timelineFocus].alt}
            />
            <div className="slide-scrim timeline-scrim" />
            <div className="slide-heading"><span className="slide-kicker">GAME · CHẠY ĐUA VỚI THỜI GIAN</span><h1>Chạm theo đúng thứ tự</h1><p>Sai một bước, đồng hồ quay lại.</p></div>
            <div
              key={`${timelineChoices[timelineFocus].place}-${timelineFocus}`}
              className={`timeline-scene ${timelineChoices[timelineFocus].panel}`}
              aria-live="polite"
            >
              <span>CẢNH {timelineFocus + 1} / {timelineChoices.length}</span>
              <strong>{timelineChoices[timelineFocus].fullDate}</strong>
              <h2>{timelineChoices[timelineFocus].place}</h2>
              <p>{timelineChoices[timelineFocus].moment}</p>
            </div>
            <div className="timeline-board">
              {timelineChoices.map((item,index) => (
                <button
                  key={item.label}
                  className={`${timeline.includes(index) ? "done" : ""} ${timelineFocus === index ? "active" : ""}`}
                  aria-pressed={timelineFocus === index}
                  onClick={() => chooseTimeline(index)}
                >
                  <span>{item.date}</span><b>{item.label}</b>
                </button>
              ))}
            </div>
            <div className={`timeline-result ${timeline.length === timelineChoices.length ? "complete" : ""}`}><strong>{timeline.length}/{timelineChoices.length}</strong><span>{timeline.length === timelineChoices.length ? "Mạch chiến dịch đã thông!" : "Bắt đầu từ quyết định ở Phú Xuân"}</span></div>
          </section>
        )}

        {slide === 11 && (
          <section className="lesson-slide video-slide">
            <img className="slide-image" src="/images/thang-long-chien-thang.png" alt="Không khí lễ hội chiến thắng Đống Đa" />
            <div className="slide-scrim video-scrim" />
            <div className="video-card">
              <span className="slide-kicker">PHIM NGẮN · VTV</span><h1>Nhìn lịch sử sống lại</h1>
              <div className="watch-window"><span>▶</span><b>Gợi ý xem 00:00–02:00</b><small>Tập trung vào không khí lễ hội, tượng đài và ký ức về mùng 5 Tết.</small></div>
              <a href="https://vtv.vn/video/ky-niem-235-nam-chien-thang-ngoc-hoi-dong-da-13-02-2024-662821.htm" target="_blank" rel="noreferrer">Mở video VTV ↗</a>
              <p>Dừng phim hỏi: “Chi tiết nào trong lễ hội nhắc em về câu chuyện vừa đọc?”</p>
            </div>
          </section>
        )}

        {slide === 12 && (
          <section className="lesson-slide finale-slide">
            <img className="slide-image" src="/images/quang-trung-cover.png" alt="Vua Quang Trung và đoàn quân Tây Sơn" />
            <div className="slide-scrim finale-scrim" />
            <div className="finale-copy">
              <span className="slide-kicker">MẬT MÃ CHIẾN THẮNG</span><h1><span>TỐC ĐỘ</span><span>BẤT NGỜ</span><span>PHỐI HỢP</span></h1>
              <p>Em tự hào nhất về quyết định nào của Quang Trung?</p>
              <div><button onClick={replayStory}>Đọc lại truyện</button><button onClick={() => go(0)}>Trình chiếu lại ↻</button></div>
            </div>
          </section>
        )}
      </div>

      <footer className="deck-nav">
        <button disabled={slide === 0} onClick={() => go(slide - 1)}>←</button><span>{String(slide + 1).padStart(2,"0")} / {TOTAL_SLIDES}</span><button disabled={slide === TOTAL_SLIDES - 1} onClick={() => go(slide + 1)}>→</button>
      </footer>
    </main>
  );
}
