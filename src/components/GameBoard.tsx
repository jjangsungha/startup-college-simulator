"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Brain, Users, Award, BookOpen, Bell, AlertTriangle, Coffee, Sparkles, ShieldAlert, LifeBuoy, ExternalLink, HelpCircle, ChevronRight, ArrowRight, CheckCircle, Flag, MessageSquare, UserCheck } from "lucide-react";
import { Major, Choice, Quest, StatEffects } from "../data/majorData";
import { DialogueEvent, DialogueOption } from "../hooks/useGameState";
import PixelAvatar from "./PixelAvatar";

interface GameBoardProps {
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
  currentGrade: number;
  currentTurn: number;
  isJobSearching: boolean;
  jobSearchingTurns: number;
  currentCards: Choice[];
  activeQuest: Quest | null;
  showMentalRestPopup: boolean;
  showStatWarningModal?: boolean;
  warningStatName?: string;
  onCloseStatWarning?: () => void;
  activeDialogueEvent?: DialogueEvent | null;
  onConfirmDialogueOption?: (option: DialogueOption) => void;
  lastChoiceFeedback: {
    choiceName: string;
    effects: StatEffects;
    description: string;
  } | null;
  onSelectCard: (choice: Choice) => void;
  onQuestComplete: (quest: Quest) => void;
  onExecuteMentalRest: () => void;
  historyLog: any[];
}

export default function GameBoard({
  selectedMajor,
  avatar,
  stats,
  currentGrade,
  currentTurn,
  isJobSearching,
  jobSearchingTurns,
  currentCards,
  activeQuest,
  showMentalRestPopup,
  showStatWarningModal = false,
  warningStatName = "HP 멘탈 및 체력",
  onCloseStatWarning,
  activeDialogueEvent = null,
  onConfirmDialogueOption,
  lastChoiceFeedback,
  onSelectCard,
  onQuestComplete,
  onExecuteMentalRest,
  historyLog
}: GameBoardProps) {
  const [hoveredCardId, setHoveredCardId] = useState<string | null>(null);
  const [narrativeText, setNarrativeText] = useState("");
  const [displayedText, setDisplayedText] = useState("");
  const [activeCardActionName, setActiveCardActionName] = useState<string | null>(null);

  // 기본 내레이션 관리
  useEffect(() => {
    if (activeDialogueEvent) {
      setNarrativeText(`[${activeDialogueEvent.npcName}] "${activeDialogueEvent.situationText.replace(/^"|"$/g, '')}"`);
    } else if (lastChoiceFeedback) {
      setNarrativeText(`[${lastChoiceFeedback.choiceName}] 활동을 진행했습니다. ${lastChoiceFeedback.description}`);
    } else {
      setNarrativeText(selectedMajor.welcomeMessage);
    }
  }, [activeDialogueEvent, lastChoiceFeedback, selectedMajor]);

  // 대화창 텍스트 타이핑 효과
  useEffect(() => {
    let index = 0;
    setDisplayedText("");
    const interval = setInterval(() => {
      setDisplayedText((prev) => prev + narrativeText.charAt(index));
      index++;
      if (index >= narrativeText.length) {
        clearInterval(interval);
      }
    }, 18);

    return () => clearInterval(interval);
  }, [narrativeText]);

  // 🌈 선명하게 빛나는 5대 스탯 패널
  const statConfig = [
    { 
      key: "majorAptitude", 
      label: "INT 전공 적합성", 
      color: "bg-cyan-400", 
      text: "text-cyan-300", 
      icon: <Brain className="w-4 h-4 text-cyan-300" /> 
    },
    { 
      key: "extracurricular", 
      label: "EXP 비교과 스탯", 
      color: "bg-emerald-400", 
      text: "text-emerald-300", 
      icon: <BookOpen className="w-4 h-4 text-emerald-300" /> 
    },
    { 
      key: "networking", 
      label: "CHA 네트워킹 스탯", 
      color: "bg-purple-400", 
      text: "text-purple-300", 
      icon: <Users className="w-4 h-4 text-purple-300" /> 
    },
    { 
      key: "mental", 
      label: "HP 멘탈 및 체력", 
      color: "bg-rose-500", 
      text: "text-rose-300", 
      icon: <Heart className="w-4 h-4 text-rose-300 font-bold" /> 
    },
    { 
      key: "dreamGauge", 
      label: "DREAM 꿈 게이지", 
      color: "bg-amber-400", 
      text: "text-amber-300", 
      icon: <Award className="w-4 h-4 text-amber-300 font-bold" /> 
    }
  ];

  const getExpectedStatChange = (choice: Choice, statKey: keyof typeof stats) => {
    const val = choice.effects[statKey as keyof StatEffects] || 0;
    if ((statKey === "majorAptitude" || statKey === "extracurricular") && val < 0) {
      return 0;
    }
    return val;
  };

  // 전공별 고유 장소 & 테마 배경 맵핑
  const getMajorLocationTheme = (mId: string) => {
    switch (mId) {
      case "law-admin":
        return { name: "🏛️ 법경영관 모의법정 & 지식재산 고시실", bg: "from-blue-900 via-indigo-950 to-slate-900" };
      case "math-physics":
        return { name: "📐 제1과학기술관 수리물리 연구소", bg: "from-teal-900 via-slate-950 to-emerald-950" };
      case "edu-tech":
        return { name: "🎓 사범관 AI 에듀테크 스튜디오", bg: "from-purple-900 via-pink-950 to-slate-900" };
      case "quantum-eng":
        return { name: "⚛️ 국방지능정보 양자 퀀텀 랩", bg: "from-indigo-900 via-blue-950 to-slate-900" };
      case "comp-sci":
        return { name: "💻 소프트웨어ICT융합관 알고리즘 랩", bg: "from-emerald-900 via-teal-950 to-slate-900" };
      case "ai-eng":
        return { name: "🤖 AI연구센터 딥러닝 서버 룸", bg: "from-fuchsia-900 via-purple-950 to-slate-900" };
      case "electronics":
        return { name: "⚡ 공학관 반도체 임베디드 랩", bg: "from-amber-900 via-orange-950 to-slate-900" };
      case "business":
        return { name: "📊 경영관 스타트업 벤처 창업센터", bg: "from-sky-900 via-blue-950 to-slate-900" };
      case "ict-design":
        return { name: "🎨 디자인관 UI/UX 피그마 스튜디오", bg: "from-rose-900 via-pink-950 to-slate-900" };
      case "biotech":
        return { name: "🧬 생명나노관 유전자 바이오 랩", bg: "from-green-900 via-emerald-950 to-slate-900" };
      default:
        return { name: "🏛️ 대학 캠퍼스 연구관", bg: "from-indigo-900 via-slate-950 to-slate-900" };
    }
  };

  const themeInfo = getMajorLocationTheme(selectedMajor.id);

  // 총 20턴 노드 맵
  const totalTurnsList = Array.from({ length: 20 }, (_, index) => {
    const grade = Math.floor(index / 5) + 1;
    const turn = (index % 5) + 1;
    return { index, grade, turn, label: `${grade}학년 ${turn}턴` };
  });

  // 카드 선택 시 캐릭터 이동 애니메이션 핸들러
  const handleCardClick = (card: Choice) => {
    setActiveCardActionName(card.name);
    onSelectCard(card);
  };

  return (
    <div className="min-h-screen flex flex-col p-4 md:p-6 bg-[#0f1322] dot-matrix relative select-none font-sans text-slate-100">
      
      {/* 1. 상단 HUD (선명하게 빛나는 5대 스탯바) */}
      <div className="w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-4 mb-3 z-10">
        
        {/* 학년/턴 박스 */}
        <div className="retro-border-subtle p-3 flex flex-col justify-center items-center bg-[#181b2e] min-h-[74px]">
          <span className="text-xs text-amber-300 font-bold tracking-wider">CAMPUS STATUS</span>
          <h2 className="text-lg md:text-xl font-extrabold text-white tracking-widest mt-1">
            {isJobSearching ? (
              <span className="text-rose-400 animate-pulse">취준기 Turn {jobSearchingTurns}/5</span>
            ) : (
              <span>{currentGrade}학년 - {currentTurn}/5 턴</span>
            )}
          </h2>
        </div>

        {/* 🌈 선명한 컬러 패널 5대 스탯 */}
        <div className="lg:col-span-2 retro-border p-4 bg-[#181b2e] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3">
          {statConfig.map((item) => {
            const val = stats[item.key as keyof typeof stats];
            const isWarning = (item.key === "mental" && val <= 35);

            return (
              <div key={item.key} className="space-y-1.5 relative group cursor-help p-1 rounded bg-[#101222] border border-slate-800">
                <div className="flex justify-between items-center text-xs font-extrabold">
                  <span className={`flex items-center gap-1.5 ${item.text}`}>
                    {item.icon}
                    {item.key === "dreamGauge" ? "DREAM" : item.key === "majorAptitude" ? "INT" : item.key === "extracurricular" ? "EXP" : item.key === "networking" ? "CHA" : "HP"}
                  </span>
                  <span className={`${item.text} font-black text-sm drop-shadow`}>
                    {val}% {isWarning && "🚨위험"}
                  </span>
                </div>
                
                <div className={`pixel-bar-container bg-slate-900 border ${
                  item.key === "dreamGauge" ? "border-amber-400 animate-pulse" : isWarning ? "border-rose-500 animate-pulse" : "border-slate-700"
                }`}>
                  <div 
                    className={`pixel-bar-fill ${isWarning ? "bg-rose-500" : item.color}`} 
                    style={{ width: `${val}%` }}
                  ></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 🧭 가로형 화살표 타임라인 로드맵 대시보드 */}
      <div className="w-full max-w-6xl mx-auto mb-4 z-10">
        <div className="retro-border-subtle p-3 bg-[#181b2e] text-left space-y-2 rounded">
          <div className="flex justify-between items-center border-b border-slate-700 pb-1.5">
            <span className="text-xs font-extrabold text-amber-300 flex items-center gap-1.5">
              <Flag className="w-4 h-4 text-amber-300" /> 🗺️ 4년 대학 라이프 히스토리 타임라인 로드맵 (가로 스크롤)
            </span>
            <span className="text-[11px] text-slate-300 font-mono">
              진행 상태: 총 20턴 중 {historyLog.length}턴 완료
            </span>
          </div>

          <div className="overflow-x-auto py-2 scrollbar-thin flex items-center gap-2">
            {totalTurnsList.map((node) => {
              const logMatch = historyLog[node.index];
              const isCompleted = !!logMatch;
              const isCurrent = !isJobSearching && currentGrade === node.grade && currentTurn === node.turn;

              return (
                <React.Fragment key={node.index}>
                  <div 
                    className={`shrink-0 p-2.5 rounded border-2 transition-all relative group cursor-pointer ${
                      isCurrent
                        ? "border-amber-400 bg-amber-950/80 shadow-lg scale-105 animate-pulse"
                        : isCompleted
                        ? "border-emerald-500 bg-[#121929]"
                        : "border-slate-800 bg-[#101222] opacity-60"
                    }`}
                    style={{ minWidth: "120px" }}
                  >
                    <div className="flex justify-between items-center text-[10px] font-bold mb-1">
                      <span className={isCurrent ? "text-amber-300 font-extrabold" : isCompleted ? "text-emerald-400 font-bold" : "text-slate-500"}>
                        {node.label}
                      </span>
                      {isCompleted && <CheckCircle className="w-3 h-3 text-emerald-400" />}
                      {isCurrent && <span className="text-[9px] bg-amber-400 text-black font-extrabold px-1 rounded">현재</span>}
                    </div>

                    <p className="text-xs font-bold text-white truncate max-w-[110px]" title={logMatch ? logMatch.actionName : "대기 중"}>
                      {logMatch ? logMatch.actionName : "진행 예정"}
                    </p>
                  </div>

                  {node.index < 19 && (
                    <ArrowRight className={`w-4 h-4 shrink-0 ${
                      isCompleted ? "text-emerald-400" : "text-slate-700"
                    }`} />
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>
      </div>

      {/* 🎬 2. 중앙 비주얼 무대: 3가지 카드 선택 시 캐릭터가 강의실로 걸어가고 활동하는 무대 연출! */}
      <div className="w-full max-w-6xl mx-auto flex-1 grid grid-cols-1 md:grid-cols-4 gap-4 mb-4 z-10">
        
        {/* 비주얼 일러스트 스크린 (3칸) */}
        <div className="md:col-span-3 retro-border p-0 bg-[#0d101d] overflow-hidden relative min-h-[320px] flex flex-col justify-between">
          <div className={`absolute inset-0 bg-gradient-to-b ${themeInfo.bg} opacity-95 z-0`}></div>
          
          <div className="absolute top-8 left-12 w-2 h-2 bg-yellow-300 animate-pulse"></div>
          <div className="absolute top-16 right-32 w-2 h-2 bg-yellow-200 animate-ping"></div>

          <svg className="absolute bottom-12 w-full h-32 z-0 opacity-20 pointer-events-none" viewBox="0 0 500 100" preserveAspectRatio="none">
            <path d="M 0 100 L 0 50 L 40 50 L 50 20 L 70 20 L 80 50 L 120 50 L 150 100 Z" fill="#475569" />
            <path d="M 180 100 L 220 30 L 260 100 Z" fill="#334155" />
            <path d="M 300 100 L 300 40 L 420 40 L 420 100 Z" fill="#475569" />
            <line x1="0" y1="100" x2="500" y2="100" stroke="#000" strokeWidth="4" />
          </svg>

          <div className="absolute top-3 left-3 bg-[#181b2e]/90 border-2 border-slate-600 px-3 py-1 text-xs text-slate-100 font-bold z-10 flex items-center gap-2">
            <span>위치:</span>
            <span className="text-amber-300">{themeInfo.name}</span>
          </div>

          {/* 🌟 인터랙티브 픽셀 캐릭터 이동 & 강의실 과제 활동 연출 무대 */}
          <div className="w-full flex-1 flex items-center justify-center relative z-10 pt-6 px-4">
            <div className="flex items-end justify-center gap-8 md:gap-16">
              
              {/* 🚶‍♂️ 플레이어 픽셀 아바타 (걸어가는 이동 및 과제 활동 모션) */}
              <motion.div 
                animate={{
                  x: activeDialogueEvent ? [0, 25, 0] : [0, 10, -10, 0],
                  y: activeDialogueEvent ? [0, -5, 0] : [0, -2, 0]
                }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="flex flex-col items-center relative"
              >
                {/* 선택한 카드의 활동 픽셀 말풍선 */}
                {activeDialogueEvent && (
                  <motion.div 
                    initial={{ scale: 0.8, y: 10 }}
                    animate={{ scale: 1, y: 0 }}
                    className="absolute -top-10 left-1/2 -translate-x-1/2 bg-amber-400 text-black text-[11px] font-extrabold px-3 py-1 rounded shadow-lg animate-pulse whitespace-nowrap border-2 border-black"
                  >
                    🔥 [{activeDialogueEvent.cardName}] 강의실 실습 탐구 중!
                  </motion.div>
                )}

                <PixelAvatar
                  hairStyle={avatar.hairStyle}
                  hairColor={avatar.hairColor}
                  outfitColor={avatar.outfitColor}
                  accessory={selectedMajor.id === "quantum-eng" ? "quantum" : "keyboard"}
                  isBouncing={true}
                  size={140}
                />

                <div className="bg-[#181b2e] border-2 border-white px-3 py-1 text-xs text-white font-extrabold tracking-wide mt-2 shadow-md text-center">
                  Lv.{isJobSearching ? "4 (졸업)" : currentGrade} {avatar.name}
                </div>
              </motion.div>

              {/* 👨‍🏫 교수님 / 👩‍🎓 선배 / 💼 멘토 NPC 픽셀 아바타 */}
              {activeDialogueEvent ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.8, x: 30 }}
                  animate={{ opacity: 1, scale: 1, x: 0 }}
                  className="flex flex-col items-center"
                >
                  <div className="relative">
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-cyan-400 text-black text-[10px] font-black px-2.5 py-0.5 rounded shadow border border-black whitespace-nowrap">
                      {activeDialogueEvent.npcName}
                    </div>
                    <PixelAvatar
                      hairStyle="style1"
                      hairColor="#1f2937"
                      outfitColor="#3b82f6"
                      accessory="keyboard"
                      isBouncing={true}
                      size={140}
                    />
                  </div>
                  <div className="bg-[#181b2e] border-2 border-amber-400 px-3 py-1 text-xs text-amber-300 font-extrabold tracking-wide mt-2 shadow-md text-center">
                    {activeDialogueEvent.npcAvatar} {activeDialogueEvent.npcName}
                  </div>
                </motion.div>
              ) : (
                <div className="flex flex-col items-center opacity-60 hover:opacity-100 transition">
                  <PixelAvatar
                    hairStyle="style1"
                    hairColor="#374151"
                    outfitColor="#4b5563"
                    accessory="keyboard"
                    size={120}
                  />
                  <div className="bg-[#101222] border border-slate-700 px-2 py-0.5 text-[11px] text-slate-400 font-bold mt-1 text-center">
                    👨‍🏫 지도 교수님
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* 또렷한 내레이션 대화창 */}
          <div className="bg-[#181b2e] border-t-4 border-slate-900 p-4 md:p-5 z-10 min-h-[100px] relative">
            <div className="absolute -top-3.5 left-4 bg-amber-400 text-black font-extrabold border-2 border-black px-2.5 py-0.5 text-xs">
              SYSTEM NARRATIVE
            </div>
            
            <p className="text-sm md:text-base text-slate-100 font-medium leading-relaxed pt-1 text-left">
              {displayedText}
              <span className="inline-block w-2 h-4 bg-slate-100 ml-1 animate-blink"></span>
            </p>
          </div>
        </div>

        {/* 📜 최근 활동 피드백 (고정 높이 h-[320px] max-h-[320px]) */}
        <div className="retro-border-subtle p-4 bg-[#181b2e] flex flex-col h-[320px] max-h-[320px] overflow-hidden">
          <h3 className="text-xs font-extrabold text-amber-300 border-b-2 border-slate-700 pb-2 mb-2 tracking-wider text-center shrink-0">
            📜 최근 활동 피드백
          </h3>
          
          <div className="flex-1 overflow-y-auto space-y-3 pr-1 text-left scrollbar-thin">
            {historyLog.length === 0 ? (
              <p className="text-xs text-slate-400 text-center pt-8 leading-relaxed">
                아직 포트폴리오에 기재할<br />활동 이력이 없습니다.
              </p>
            ) : (
              [...historyLog].reverse().map((log, idx) => (
                <div key={idx} className="border-l-2 border-emerald-400 pl-2 text-xs space-y-1">
                  <div className="flex justify-between text-slate-400 text-[11px] font-bold">
                    <span>[{log.grade}] {log.turn}턴</span>
                  </div>
                  <p className="text-slate-100 font-bold leading-snug" title={log.actionName}>
                    {log.actionName}
                  </p>
                  <p className="text-emerald-300 text-[11px] font-bold">
                    {log.feedbackText}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* 3. 하단 3가지 카드 선택 영역 */}
      <div className="w-full max-w-6xl mx-auto z-10">
        <div className="text-center mb-3">
          <span className="text-xs font-bold text-amber-300 tracking-wider animate-blink">
            ▼ 아래 3가지 카드를 선택하면 캐릭터가 해당 강의실/실습실로 이동하여 대화를 진행합니다 ▼
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {currentCards.map((card) => {
            const isHovered = hoveredCardId === card.id;

            return (
              <motion.div
                key={card.id}
                onMouseEnter={() => setHoveredCardId(card.id)}
                onMouseLeave={() => setHoveredCardId(null)}
                whileHover={{ y: -6, scale: 1.02 }}
                onClick={() => handleCardClick(card)}
                className={`retro-border-single p-4 md:p-5 bg-[#1a1d30] cursor-pointer relative min-h-[180px] flex flex-col justify-between transition-all select-none ${
                  isHovered ? "border-amber-400 shadow-2xl bg-[#232742]" : "border-slate-800"
                }`}
              >
                <div className="flex justify-between items-center border-b-2 border-slate-700 pb-2 mb-2 text-left">
                  <span className="text-xs bg-[#101222] text-amber-300 px-2 py-0.5 font-extrabold border border-slate-700">
                    {card.type}
                  </span>
                  
                  <div className="flex gap-1 text-xs font-extrabold text-amber-300">
                    {card.effects.dreamGauge && card.effects.dreamGauge > 0 && (
                      <span className="flex items-center gap-1"><Sparkles className="w-3 h-3 text-amber-300" />DREAM</span>
                    )}
                  </div>
                </div>

                <div className="flex-1 flex flex-col justify-center text-left py-1">
                  <h4 className="text-sm md:text-base font-extrabold text-white leading-snug">
                    {card.name}
                  </h4>
                  <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
                    {card.description}
                  </p>
                </div>

                <div className="border-t-2 border-slate-700 pt-2 mt-2 grid grid-cols-5 gap-1 text-xs text-center font-extrabold">
                  {statConfig.map((item) => {
                    const diff = getExpectedStatChange(card, item.key as keyof typeof stats);
                    if (diff === 0) return <div key={item.key} className="text-slate-600">-</div>;

                    const isPositive = diff > 0;
                    const sign = isPositive ? "+" : "";
                    const textColor = isPositive ? item.text : "text-rose-400";

                    return (
                      <div key={item.key} className={`${textColor} bg-[#101222] p-1 border border-slate-800 rounded`}>
                        {item.key === "majorAptitude" ? "INT" : item.key === "extracurricular" ? "EXP" : item.key === "networking" ? "CHA" : item.key === "mental" ? "HP" : "DRM"}
                        <br />
                        {sign}{diff}%
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* 💬 비주얼 노벨 대화 선택지 팝업 (100% 리얼 대학 라이프 사람 대화) */}
      <AnimatePresence>
        {activeDialogueEvent && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-[#0a0c16]/95 flex items-center justify-center p-4 z-50 select-none font-sans"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 30 }}
              className="w-full max-w-xl retro-border-accent p-6 bg-[#181b2e] text-left space-y-5 border-t-8 border-amber-400 relative"
            >
              <div className="flex justify-between items-center border-b-2 border-slate-700 pb-3">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{activeDialogueEvent.npcAvatar}</span>
                  <div>
                    <span className="text-xs font-extrabold text-amber-300 block">INTERACTIVE STORY EVENT</span>
                    <h2 className="text-lg md:text-xl font-extrabold text-white">
                      {activeDialogueEvent.title}
                    </h2>
                  </div>
                </div>
                <span className="text-xs bg-[#101222] text-amber-300 font-extrabold px-2.5 py-1 border border-slate-700 rounded">
                  {activeDialogueEvent.cardName}
                </span>
              </div>

              <div className="bg-[#101222] p-4 border-2 border-slate-700 space-y-2 rounded text-xs md:text-sm text-slate-100 leading-relaxed relative">
                <span className="text-[11px] font-bold text-cyan-300 block">
                  💬 {activeDialogueEvent.npcName}의 제안 및 대화 상황:
                </span>
                <p className="italic text-slate-100 font-medium">
                  {activeDialogueEvent.situationText}
                </p>
              </div>

              <div className="space-y-3 pt-1">
                <span className="text-xs font-extrabold text-white block">
                  ▼ 어떤 방향으로 과제 탐구를 수행하고 대답하시겠습니까?
                </span>

                {activeDialogueEvent.options.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onConfirmDialogueOption && onConfirmDialogueOption(opt)}
                    className="w-full text-left p-3.5 border-2 border-slate-700 hover:border-amber-400 bg-[#121528] hover:bg-[#1a1e38] transition-all rounded group flex flex-col justify-between"
                  >
                    <span className="text-sm font-extrabold text-white group-hover:text-amber-300 mb-1">
                      {opt.text}
                    </span>
                    <span className="text-xs text-emerald-300 font-bold">
                      {opt.subText}
                    </span>
                  </button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 🚨 스탯 위험 경고 모달 */}
      <AnimatePresence>
        {showStatWarningModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-[#0a0c16]/95 flex items-center justify-center p-4 z-50 select-none font-sans"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 30 }}
              className="w-full max-w-lg retro-border-accent p-6 bg-[#241717] text-left space-y-5 border-t-8 border-rose-500 relative"
            >
              <div className="flex items-center gap-3 text-rose-400 border-b-2 border-slate-800 pb-3">
                <ShieldAlert className="w-8 h-8 animate-bounce shrink-0" />
                <div>
                  <span className="text-xs font-extrabold text-rose-400 animate-pulse block">CRITICAL ALERT</span>
                  <h2 className="text-lg md:text-xl font-extrabold text-white">
                    🚨 위험! [{warningStatName}] 수치 주의 경고
                  </h2>
                </div>
              </div>

              <div className="bg-[#181b2e] p-4 border-2 border-slate-700 space-y-3 text-xs text-slate-200 leading-relaxed rounded">
                <p className="text-slate-100 font-bold">
                  학업 및 캠퍼스 생활 중 스트레스와 체력이 저하되어 <b>위험 수준</b>에 도달했습니다.<br />
                  무리한 진행은 번아웃을 유발할 수 있으므로 전문 상담과 케어가 필요합니다!
                </p>

                <div className="bg-[#101222] p-3.5 border-2 border-rose-500 rounded space-y-2">
                  <span className="text-xs font-extrabold text-amber-300 flex items-center gap-1.5">
                    <LifeBuoy className="w-4 h-4" /> 💡 권장 전문가 상담 및 대처 가이드:
                  </span>

                  <div className="space-y-2 text-xs text-slate-200 pt-1">
                    <div className="flex items-start gap-2 bg-[#181b2e] p-2 border border-slate-800 rounded">
                      <span className="text-amber-300 font-extrabold shrink-0">방법 1.</span>
                      <p className="text-slate-100 font-bold">
                        <b>커리어넷(www.career.go.kr)에서 무료 진로 상담을 신청</b>하거나 전문 진로 상담을 받아보세요!
                      </p>
                    </div>

                    <div className="flex items-start gap-2 bg-[#181b2e] p-2 border border-slate-800 rounded">
                      <span className="text-emerald-400 font-extrabold shrink-0">방법 2.</span>
                      <p className="text-slate-100 font-bold">
                        교내 학생생활상담센터 및 멘토 교수님 1:1 상담을 이용하여 스트레스를 케어하세요.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <button
                onClick={onCloseStatWarning}
                className="retro-btn retro-btn-accent text-sm font-extrabold w-full py-3.5 flex items-center justify-center gap-2"
              >
                <span>상담 가이드 확인 및 멘탈 보정 (+20%) 회복 후 진행</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 퀘스트 팝업 모달 */}
      <AnimatePresence>
        {activeQuest && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-[#0a0c16]/90 flex items-center justify-center p-4 z-50 select-none"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 50 }}
              className="w-full max-w-lg retro-border-accent p-6 bg-[#181b2e] text-center space-y-6 relative border-t-8 border-amber-400"
            >
              <div className="flex justify-center items-center gap-3 text-amber-300">
                <Bell className="w-7 h-7 animate-bounce" />
                <h2 className="text-xl font-extrabold tracking-wider animate-pulse">
                  QUEST TRIGGERED!
                </h2>
                <Bell className="w-7 h-7 animate-bounce" />
              </div>

              <div className="bg-[#101222] p-4 border-4 border-slate-900 space-y-3 text-left">
                <h3 className="text-base font-extrabold text-white">
                  🔥 {activeQuest.name}
                </h3>
                <p className="text-sm text-slate-200 leading-relaxed">
                  {activeQuest.description}
                </p>

                <div className="border-t-2 border-slate-700 pt-2 mt-2 space-y-1">
                  <span className="text-xs text-amber-300 font-extrabold block">
                    [도전 요구 조건 만족]
                  </span>
                  <div className="grid grid-cols-3 gap-2 text-xs text-slate-300 font-bold">
                    {activeQuest.conditions.majorAptitude && (
                      <span>INT 전공 &ge; {activeQuest.conditions.majorAptitude}%</span>
                    )}
                    {activeQuest.conditions.extracurricular && (
                      <span>EXP 비교과 &ge; {activeQuest.conditions.extracurricular}%</span>
                    )}
                    {activeQuest.conditions.networking && (
                      <span>CHA 네트워킹 &ge; {activeQuest.conditions.networking}%</span>
                    )}
                  </div>
                </div>
              </div>

              <div className="bg-[#101222] p-3 border-2 border-emerald-400 text-left space-y-1">
                <span className="text-xs text-emerald-300 font-extrabold flex items-center gap-1">
                  🎁 성공 보상 획득!
                </span>
                <p className="text-xs text-white font-bold leading-normal">
                  {activeQuest.rewards.majorAptitude ? `전공 적합성 +${activeQuest.rewards.majorAptitude}%, ` : ""}
                  {activeQuest.rewards.extracurricular ? `비교과 스탯 +${activeQuest.rewards.extracurricular}%, ` : ""}
                  {activeQuest.rewards.networking ? `네트워킹 +${activeQuest.rewards.networking}%, ` : ""}
                  {activeQuest.rewards.dreamGauge ? `꿈 게이지 +${activeQuest.rewards.dreamGauge}%, ` : ""}
                  {activeQuest.rewards.mental ? `멘탈 +${activeQuest.rewards.mental}%, ` : ""}
                </p>
              </div>

              <button
                onClick={() => onQuestComplete(activeQuest)}
                className="retro-btn retro-btn-primary text-sm font-bold w-full py-3.5"
              >
                퀘스트 완수 및 스펙업하기
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 강제 휴식 팝업 모달 */}
      <AnimatePresence>
        {showMentalRestPopup && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-[#0a0c16]/90 flex items-center justify-center p-4 z-50 select-none"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 50 }}
              className="w-full max-w-md retro-border p-6 bg-[#241a1a] text-center space-y-6 border-t-8 border-rose-500"
            >
              <div className="flex justify-center items-center gap-2 text-rose-400">
                <AlertTriangle className="w-7 h-7 animate-bounce" />
                <h2 className="text-xl font-extrabold tracking-wider">
                  SICK LEAVE / 번아웃 발생
                </h2>
                <AlertTriangle className="w-7 h-7 animate-bounce" />
              </div>

              <div className="bg-[#101222] p-4 border-4 border-slate-900 text-left space-y-3">
                <p className="text-sm text-slate-200 leading-relaxed">
                  학업과 대외활동에 무리하여 <b>멘탈 및 체력(HP)이 바닥났습니다.</b><br />
                  이번 학기는 아무것도 하지 못하고 강제로 휴식턴을 가지게 됩니다.
                </p>
                <div className="flex items-center gap-2 text-emerald-400 text-sm font-bold">
                  <Coffee className="w-4 h-4" />
                  <span>휴식 효과: 멘탈 +30% 즉시 회복</span>
                </div>
              </div>

              <button
                onClick={onExecuteMentalRest}
                className="retro-btn retro-btn-danger text-sm font-bold w-full py-3.5"
              >
                요양하며 강제 휴식 턴 보내기 (1턴 경과)
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
