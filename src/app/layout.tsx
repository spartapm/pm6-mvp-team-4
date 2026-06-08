import type { Metadata, Viewport } from "next";
import "./globals.css";
import { RunProvider } from "@/lib/RunContext";
import { ToastProvider } from "@/components/Toast";

export const metadata: Metadata = {
  title: "SproutSquad — AI 사내교육 커리큘럼 큐레이터",
  description: "AI가 직무·진단을 분석해 맞춤형 사내교육 커리큘럼을 자동 설계합니다.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <head>
        <link
          rel="stylesheet"
          as="style"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css"
        />
      </head>
      <body>
        <ToastProvider>
          <RunProvider>
            <div className="mx-auto flex min-h-screen w-full max-w-[860px] flex-col">
              {children}
            </div>
          </RunProvider>
        </ToastProvider>
      </body>
    </html>
  );
}
