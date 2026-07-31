import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "과 몰입 : 대학 라이프 시뮬레이터 - 레트로 픽셀 RPG",
  description: "고등학생들의 진로 탐색 및 동기부여를 위한 대학 라이프 픽셀 시뮬레이션 게임. 국방지능정보융합공학부 지능정보양자공학전공 생활을 생생히 체험해 보세요!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="h-full">
      <body className="min-h-full flex flex-col bg-retro-bg text-foreground">
        {children}
      </body>
    </html>
  );
}
