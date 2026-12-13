import { useEffect, useRef, useState } from "react";
import R from "../components/R";
import { RefProvider } from "../components/Ref";

export default function MainPage() {
  const scrollRef = useRef(null);
  const [scrolled, setScrolled] = useState(false);
  const [atBottom, setAtBottom] = useState(false);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const onScroll = () => {
      setScrolled(el.scrollTop > 0);
      setAtBottom(el.scrollTop + el.clientHeight >= el.scrollHeight - 1);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    const ro = new ResizeObserver(onScroll);
    ro.observe(el);
    return () => {
      el.removeEventListener("scroll", onScroll);
      ro.disconnect();
    };
  }, []);

  return (
    <div className="flex-1 relative overflow-hidden">
      <div
        ref={scrollRef}
        className="absolute inset-0 overflow-y-auto max-sm:px-1 sm:px-16 text-[clamp(28px,max(3.6vw,3.6vh),80px)] font-serif text-justify font-black break-all hyphens-auto"
      >
        <RefProvider>
          2026. 알겠지? 믈라덴 피. 빨간색이 되고 싶어. 테드 벤슨. 사랑해 나의
          동산 위 왕자님. 세이지 안도. 움츠리면 끝. <R i={0} />. 2025.
          无法触及无法生存无法死去. 壬午. 벨라미 란. CERTIFIED HOEMAXXER.{" "}
          <R i={1} />. 제물은 돈─은총은 마약. 커크 새터필드. 너무 쉬워.{" "}
          <R i={2} />. 트위기. 2024. 기억할 필요 없어 그게 아름다운 점이지.
          마테이 야보르닉. 시빅. 2023. 그가 말을 하지 않는 이유는 폭소를 간신히
          참고 있기 때문이다. 누스랏 시슬랴니코프. 무하. 비로소 보이는군
          대낮처럼 훤히. <R i={3} />. 조지 베일리. 선셋.
          山曰く/全部投げろ、掃け/一本勝負だ。 弁天橋 · バイロン。 2022. 백 색
          왜성. 데시데리오 소사. 골드 맨 맨해튼. 아뇰로 트리폴리······.
        </RefProvider>
      </div>
      <div
        className="pointer-events-none absolute top-0 left-0 right-0 h-[2em] z-10 transition-opacity duration-300 ease-out"
        style={{
          opacity: scrolled ? 1 : 0,
          background:
            "linear-gradient(to bottom, #ededec 0%, rgba(237,237,236,0) 100%)",
        }}
      />
      <div
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-[2em] z-10 transition-opacity duration-300 ease-out"
        style={{
          opacity: atBottom ? 0 : 1,
          background:
            "linear-gradient(to top, #ededec 0%, rgba(237,237,236,0) 100%)",
        }}
      />
    </div>
  );
}
