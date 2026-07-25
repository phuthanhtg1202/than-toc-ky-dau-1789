import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://than-toc-ky-dau-1789.titanai6868.chatgpt.site"),
  title: "Thần tốc Kỷ Dậu 1789 | Lịch sử tương tác",
  description:
    "Truyện lật toàn màn hình và bài học tương tác 60 phút về chiến thắng Ngọc Hồi – Đống Đa của vua Quang Trung.",
  openGraph: {
    title: "Thần tốc Kỷ Dậu 1789",
    description: "Năm ngày xuyên Tết. Năm mũi tiến công. Một chiến thắng của tốc độ và trí tuệ.",
    type: "website",
    images: [{ url: "/og.png", width: 1674, height: 941, alt: "Thần tốc Kỷ Dậu 1789 – Ngọc Hồi Đống Đa" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Thần tốc Kỷ Dậu 1789",
    description: "Bài học lịch sử tương tác về chiến thắng Ngọc Hồi – Đống Đa.",
    images: ["/og.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}
