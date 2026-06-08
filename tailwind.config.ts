import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // SproutSquad = 다크 테마 + 보라색 Primary
        bg: "#0b0b12", // 페이지 배경
        surface: "#15151f", // 카드 배경
        surface2: "#1c1c28", // 카드 내부/입력 배경
        line: "#2a2a3a", // 보더
        ink: "#f3f4f8", // 기본 텍스트
        sub: "#9aa0b4", // 보조 텍스트
        muted: "#ffffff", // 더 흐린 텍스트 (QA: rgb(107,113,134) → 흰색)
        // 브랜드/상태
        brand: "#7c5cff", // 보라 Primary
        brandSoft: "#2a2150",
        accent: "#ff7a45", // 강의실 학습하기(주황)
        good: "#34d399", // 잘하는 것(초록)
        warn: "#fbbf24", // 부족(노랑)
        info: "#60a5fa",
        danger: "#f87171",
      },
      fontFamily: {
        sans: [
          "Pretendard",
          "-apple-system",
          "BlinkMacSystemFont",
          "system-ui",
          "Roboto",
          "sans-serif",
        ],
      },
      // QA: 16px 미만 텍스트는 모두 16px로. xs/sm/base 를 16px로 통일.
      fontSize: {
        xs: ["16px", { lineHeight: "1.5" }],
        sm: ["16px", { lineHeight: "1.5" }],
        base: ["16px", { lineHeight: "1.6" }],
        lg: ["18px", { lineHeight: "1.6" }],
        xl: ["20px", { lineHeight: "1.5" }],
        "2xl": ["24px", { lineHeight: "1.4" }],
        "3xl": ["30px", { lineHeight: "1.3" }],
      },
      boxShadow: {
        card: "0 1px 2px rgba(0,0,0,0.4), 0 8px 24px rgba(0,0,0,0.25)",
        glow: "0 0 0 1px rgba(124,92,255,0.5), 0 8px 30px rgba(124,92,255,0.25)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "pop-in": {
          "0%": { opacity: "0", transform: "scale(0.96)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        sprout: {
          "0%,100%": { transform: "translateY(0) rotate(-3deg)" },
          "50%": { transform: "translateY(-6px) rotate(3deg)" },
        },
        "bar-grow": {
          "0%": { width: "0%" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.35s ease-out both",
        "pop-in": "pop-in 0.2s ease-out both",
        sprout: "sprout 1.6s ease-in-out infinite",
        "bar-grow": "bar-grow 0.8s ease-out both",
      },
    },
  },
  plugins: [],
};

export default config;
