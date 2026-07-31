"use client";

import React, { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Download, RefreshCw, Award, Calendar, Sparkles, ScrollText, CheckCircle2, BookmarkCheck } from "lucide-react";
import html2canvas from "html2canvas";
import { Major } from "../data/majorData";
import { HistoryLogItem } from "../hooks/useGameState";
import PixelAvatar from "./PixelAvatar";

interface EndingScreenProps {
  selectedMajor: Major;
  avatar: {
    name: string;
    hairStyle: string;
    hairColor: string;
    outfitColor: string;
  };
  stats: {
    majorAptitude: number;
    extracurricular: number;
    networking: number;
    mental: number;
    dreamGauge: number;
  };
  historyLog: HistoryLogItem[];
  isJobSearching: boolean;
  onRestart: () => void;
}

export default function EndingScreen({
  selectedMajor,
  avatar,
  stats,
  historyLog,
  isJobSearching,
  onRestart
}: EndingScreenProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [title, setTitle] = useState("");
  const [endingType, setEndingType] = useState<"happy" | "bad">("happy");
  const [confettis, setConfettis] = useState<{ id: number; x: number; y: number; color: string; size: number }[]>([]);

  // 학년별 히스토리 스토리 분류
  const getGradeHistory = (targetGrade: string) => {
    return historyLog.filter((log) => log.grade === targetGrade);
  };

  const grade1Logs = getGradeHistory("1학년");
  const grade2Logs = getGradeHistory("2학년");
  const grade3Logs = getGradeHistory("3학년");
  const grade4Logs = getGradeHistory("4학년");
  const jobLogs = getGradeHistory("취준기");

  // 엔딩 유형 및 칭호 결정
  useEffect(() => {
    if (stats.dreamGauge >= 100) {
      setEndingType("happy");
      
      if (selectedMajor.id === "quantum-eng") {
        setTitle("⚛️ [육각형 밸런스형 양자 정보 인재]");
      } else if (selectedMajor.id === "law-admin") {
        setTitle("🏛️ [지식재산 및 법률 행정 전문가]");
      } else if (selectedMajor.id === "math-physics") {
        setTitle("📐 [수리 물리 데이터 연구 마스터]");
      } else if (selectedMajor.id === "edu-tech") {
        setTitle("🎓 [차세대 AI 에듀테크 창의 인재]");
      } else if (selectedMajor.id === "biotech") {
        setTitle("🧬 [미래 바이오 헬스케어 연구원]");
      } else if (selectedMajor.id === "comp-sci") {
        setTitle("💻 [육각형 밸런스형 풀스택 개발자]");
      } else if (selectedMajor.id === "business") {
        setTitle("📊 [혁신 스타트업 벤처 대표]");
      } else if (selectedMajor.id === "ict-design") {
        setTitle("🎨 [인터랙티브 UI/UX 디자이너]");
      } else {
        setTitle("🌟 [육각형 밸런스형 전공 창의 인재]");
      }
    } else {
      setEndingType("bad");
      setTitle("💤 [졸업 유예의 방랑자]");
    }
  }, [stats, selectedMajor]);

  // 폭죽 효과
  useEffect(() => {
    if (endingType === "happy") {
      const colors = ["#10b981", "#3b82f6", "#f59e0b", "#ef4444", "#8b5cf6", "#ec4899"];
      const particles = Array.from({ length: 70 }).map((_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * -20 - 5,
        color: colors[Math.floor(Math.random() * colors.length)],
        size: Math.random() * 8 + 6
      }));
      setConfettis(particles);
    }
  }, [endingType]);

  // 카드 이미지 다운로드
  const handleDownload = async () => {
    if (!cardRef.current) return;
    try {
      const canvas = await html2canvas(cardRef.current, {
        useCORS: true,
        backgroundColor: "#0f1322",
        scale: 2
      });
      const dataUrl = canvas.toDataURL("image/png");
      const link = document.createElement("a");
      link.download = `${avatar.name}_${selectedMajor.name}_대학인생_스토리리포트.png`;
      link.href = dataUrl;
      link.click();
    } catch (error) {
      console.error("카드 다운로드 실패:", error);
    }
  };

  const accessoryType = selectedMajor.id === "quantum-eng" ? "quantum" : "keyboard";

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-[#0f1322] dot-matrix relative select-none overflow-y-auto py-8 font-sans text-slate-100">
      
      {/* 해피 엔딩 폭죽 입자 */}
      {endingType === "happy" && (
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
          {confettis.map((p) => (
            <motion.div
              key={p.id}
              style={{
                position: "absolute",
                left: `${p.x}%`,
                top: `${p.y}%`,
                width: p.size,
                height: p.size,
                backgroundColor: p.color,
                boxShadow: "2px 2px 0px 0px #000"
              }}
              animate={{
                y: ["0vh", "110vh"],
                x: [`${p.x}%`, `${p.x + (Math.random() * 20 - 10)}%`],
                rotate: [0, 360 * (Math.random() * 2 - 1)]
              }}
              transition={{
                duration: Math.random() * 3 + 2.5,
                ease: "easeOut",
                repeat: Infinity,
                repeatDelay: Math.random() * 2
              }}
            />
          ))}
        </div>
      )}

      {/* 헤더 바 */}
      <div className="w-full max-w-2xl mb-4 text-center z-10 space-y-2">
        <div className="bg-[#181b2e] border-2 border-amber-400 p-3 rounded inline-block">
          <h1 className="text-xl md:text-3xl text-white font-extrabold tracking-wider flex items-center justify-center gap-2">
            [GAME CLEAR] 👾 꿈 게이지 100% 달성!
          </h1>
        </div>
        <p className="text-sm text-amber-300 font-bold">
          "{selectedMajor.name} {avatar.name} 학우의 대학 인생 시뮬레이션 완료"
        </p>
      </div>

      {/* 🌟 스토리 중심 4년 포트폴리오 결과지 (스탯 수치 제거, 서사 리포트) */}
      <div 
        ref={cardRef}
        id="ending-report-card"
        className="w-full max-w-2xl retro-border p-6 bg-[#181b2e] z-10 relative space-y-5 text-left border-t-8 border-amber-400"
      >
        {/* 아바타 & 최종 칭호 Header */}
        <div className="flex flex-col md:flex-row items-center gap-5 bg-[#101222] p-4 border-2 border-slate-700 rounded">
          <div className="w-28 h-28 retro-border bg-[#0d101d] flex items-center justify-center shrink-0">
            <PixelAvatar
              hairStyle={avatar.hairStyle}
              hairColor={avatar.hairColor}
              outfitColor={avatar.outfitColor}
              accessory={accessoryType}
              isBouncing={true}
              size={90}
            />
          </div>

          <div className="space-y-1.5 text-center md:text-left flex-1">
            <span className="text-xs text-amber-300 font-extrabold block">GRADUATION PORTFOLIO TITLE</span>
            <h2 className="text-lg md:text-xl font-black text-white">
              ■ 나의 도트 캐릭터 최종 칭호: <span className="text-amber-300">{title}</span>
            </h2>
            <p className="text-xs text-slate-300">
              전공: <b>{selectedMajor.name}</b> | 주인공: <b>{avatar.name}</b>
            </p>
          </div>
        </div>

        {/* 📜 픽셀 스토리 타임라인 (TIMELINE) - 서사적 흐름 정리 */}
        <div className="bg-[#101222] p-5 border-2 border-slate-700 space-y-4 rounded">
          <h3 className="text-sm font-extrabold text-amber-300 border-b border-slate-700 pb-2 flex items-center gap-2">
            <ScrollText className="w-4 h-4 text-amber-300" /> ■ 픽셀 타임라인 (STORY TIMELINE)
          </h3>

          <div className="space-y-3.5 text-xs text-slate-200 leading-relaxed">
            
            {/* 1학년 */}
            <div className="flex items-start gap-2 border-l-2 border-cyan-400 pl-3">
              <span className="bg-cyan-950 text-cyan-300 font-extrabold px-2 py-0.5 rounded shrink-0">1학년</span>
              <div className="space-y-1">
                <p className="text-white font-bold">
                  {grade1Logs.length > 0 ? (
                    grade1Logs.map(l => l.actionName.replace(/\s*\([^)]*\)/g, '')).slice(0, 2).join(" & ")
                  ) : "[전공 기초 입문] & [새내기 캠퍼스 적응]"}
                </p>
                <p className="text-slate-400 text-[11px]">
                  캠퍼스에 첫발을 디디며 기초 학업 원리와 동아리 활동으로 소중한 대학 라이프를 시작했습니다.
                </p>
              </div>
            </div>

            {/* 2학년 */}
            <div className="flex items-start gap-2 border-l-2 border-emerald-400 pl-3">
              <span className="bg-emerald-950 text-emerald-300 font-extrabold px-2 py-0.5 rounded shrink-0">2학년</span>
              <div className="space-y-1">
                <p className="text-white font-bold">
                  {grade2Logs.length > 0 ? (
                    grade2Logs.map(l => l.actionName.replace(/\s*\([^)]*\)/g, '')).slice(0, 2).join(" 및 ")
                  ) : "[핵심 전공 커리큘럼] 완수 및 [학부 멘토링 봉사]"}
                </p>
                <p className="text-slate-400 text-[11px]">
                  전공 역량을 한 단계 높이고 스터디 및 멘토링으로 학 학우들과 끈끈한 인맥을 구축했습니다.
                </p>
              </div>
            </div>

            {/* 3학년 */}
            <div className="flex items-start gap-2 border-l-2 border-purple-400 pl-3">
              <span className="bg-purple-950 text-purple-300 font-extrabold px-2 py-0.5 rounded shrink-0">3학년</span>
              <div className="space-y-1">
                <p className="text-white font-bold">
                  {grade3Logs.length > 0 ? (
                    grade3Logs.map(l => l.actionName.replace(/\s*\([^)]*\)/g, '')).slice(0, 2).join(" & ")
                  ) : "[전국 대학생 프로젝트 공모전] 수상 및 퀘스트 달성!"}
                </p>
                <p className="text-slate-400 text-[11px]">
                  치열한 밤샘 연구와 팀 프로젝트 퀘스트를 성공시키며 실전 실무 역량을 다졌습니다.
                </p>
              </div>
            </div>

            {/* 4학년 */}
            <div className="flex items-start gap-2 border-l-2 border-rose-400 pl-3">
              <span className="bg-rose-950 text-rose-300 font-extrabold px-2 py-0.5 rounded shrink-0">4학년</span>
              <div className="space-y-1">
                <p className="text-white font-bold">
                  {grade4Logs.length > 0 ? (
                    grade4Logs.map(l => l.actionName.replace(/\s*\([^)]*\)/g, '')).slice(0, 2).join(" 및 ")
                  ) : "[캡스톤 디자인 랩실 프로젝트] 및 [기업 산학 인턴] 완수"}
                </p>
                <p className="text-slate-400 text-[11px]">
                  졸업 작품과 산학 현업 멘토링을 완벽하게 완수하여 자신만의 포트폴리오를 완성했습니다.
                </p>
              </div>
            </div>

            {/* 취준기 / 결실 */}
            <div className="flex items-start gap-2 border-l-2 border-amber-400 pl-3">
              <span className="bg-amber-950 text-amber-300 font-extrabold px-2 py-0.5 rounded shrink-0">결실</span>
              <div className="space-y-1">
                <p className="text-amber-300 font-extrabold">
                  최종 꿈 게이지 100% 달성 (목표 직업 / 대학원 진학 최종 성공!)
                </p>
                <p className="text-slate-300 text-[11px]">
                  꿈꾸던 분야로 당당히 진출하여 사회에 첫 발걸음을 내딛는 찬란한 결실을 거두었습니다!
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* 종합 총평 메시지 */}
        <div className="bg-[#0d101d] p-4 border border-slate-800 text-center text-xs text-slate-300 leading-relaxed font-medium rounded">
          "스스로 선택한 카드와 대화 속에서 당신만의 유일무이한 대학 4년 일대기가 완성되었습니다.<br />
          캠퍼스에서 흘린 땀방울과 인맥, 그리고 도전의 순간들이 내일의 찬란한 결실이 될 것입니다!"
        </div>
      </div>

      {/* 하단 버튼 2개 */}
      <div className="w-full max-w-2xl mt-6 flex flex-col sm:flex-row gap-4 z-10">
        <button
          onClick={handleDownload}
          className="retro-btn retro-btn-accent text-xs font-extrabold flex-1 flex items-center justify-center gap-2 py-4"
        >
          <Download className="w-4 h-4" /> [ 타임라인 도트 카드로 저장하기 ]
        </button>
        <button
          onClick={onRestart}
          className="retro-btn retro-btn-primary text-xs font-extrabold flex-1 flex items-center justify-center gap-2 py-4"
        >
          <RefreshCw className="w-4 h-4" /> [ 다른 학과 체험하기 ]
        </button>
      </div>
    </div>
  );
}
