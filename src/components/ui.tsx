"use client";

import { ChevronLeft, ChevronRight } from "./icons";

// Primary 버튼 (보라색)
export function PrimaryButton({
  children,
  onClick,
  disabled,
  loading,
  className = "",
}: {
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  loading?: boolean;
  className?: string;
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled || loading}
      className={`inline-flex items-center justify-center gap-1.5 rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-white transition active:scale-[0.99] disabled:cursor-not-allowed disabled:bg-surface2 disabled:text-muted ${className}`}
    >
      {loading && <Spinner />}
      {children}
    </button>
  );
}

export function NextButton({
  children,
  onClick,
  disabled,
  loading,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  loading?: boolean;
}) {
  return (
    <PrimaryButton onClick={onClick} disabled={disabled} loading={loading}>
      {children}
      <ChevronRight className="h-4 w-4" />
    </PrimaryButton>
  );
}

// Secondary 버튼
export function SecondaryButton({
  children,
  onClick,
  back = false,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  back?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-line bg-surface px-5 py-3 text-sm font-semibold text-sub transition hover:text-ink active:scale-[0.99]"
    >
      {back && <ChevronLeft className="h-4 w-4" />}
      {children}
    </button>
  );
}

export function Spinner({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-block animate-spin rounded-full border-2 border-white/30 border-t-white ${className}`}
      style={{ width: "1em", height: "1em" }}
      aria-label="loading"
    />
  );
}

// 하단 고정 네비게이션 바 (이전/다음)
export function BottomBar({ children }: { children: React.ReactNode }) {
  return (
    <div className="sticky bottom-0 z-20 flex items-center justify-end gap-2 border-t border-line bg-bg/90 px-5 py-4 backdrop-blur">
      {children}
    </div>
  );
}

// 섹션 카드
export function Card({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`rounded-2xl border border-line bg-surface p-5 shadow-card ${className}`}>
      {children}
    </div>
  );
}

// 라벨 + 필수 표시
export function FieldLabel({ children, required }: { children: React.ReactNode; required?: boolean }) {
  return (
    <label className="mb-2 block text-sm font-medium text-ink">
      {children}
      {required && <span className="ml-0.5 text-brand">*</span>}
    </label>
  );
}
