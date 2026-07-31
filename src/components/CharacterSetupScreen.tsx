"use client";

import React, { useState } from "react";
import { ArrowLeft, User, ShieldAlert, Award } from "lucide-react";
import { Major } from "../data/majorData";
import PixelAvatar from "./PixelAvatar";
import { motion } from "framer-motion";

interface CharacterSetupScreenProps {
  selectedMajor: Major;
  onBack: () => void;
  onStartGame: (avatarInfo: {
    name: string;
    hairStyle: string;
    hairColor: string;
    outfitColor: string;
  }) => void;
}

const HAIR_STYLES = [
  { id: "style1", label: "단정한 컷" },
  { id: "style2", label: "클래식 장발" },
  { id: "style3", label: "개성 아프로" },
  { id: "style4", label: "열정 스파이키" }
];

const HAIR_COLORS = [
  { hex: "#4a3b32", label: "브라운" },
  { hex: "#111827", label: "다크 블랙" },
  { hex: "#f59e0b", label: "골든 옐로우" },
  { hex: "#8b5cf6", label: "매직 퍼플" }
];

const OUTFIT_COLORS = [
  { hex: "#10b981", label: "새싹 그린" },
  { hex: "#3b82f6", label: "신뢰 블루" },
  { hex: "#ef4444", label: "열정 레드" },
  { hex: "#f43f5e", label: "로맨틱 핑크" }
];

export default function CharacterSetupScreen({
  selectedMajor,
  onBack,
  onStartGame
}: CharacterSetupScreenProps) {
  const [charName, setCharName] = useState("아기사자");
  const [selectedHairStyle, setSelectedHairStyle] = useState("style1");
  const [selectedHairColor, setSelectedHairColor] = useState("#4a3b32");
  const [selectedOutfitColor, setSelectedOutfitColor] = useState("#10b981");

  const handleStart = () => {
    if (!charName.trim()) return;
    onStartGame({
      name: charName,
      hairStyle: selectedHairStyle,
      hairColor: selectedHairColor,
      outfitColor: selectedOutfitColor
    });
  };

  // 아바타 전공에 따른 액세서리 타입 결정
  const accessoryType = selectedMajor.id === "quantum-eng" ? "quantum" : "keyboard";

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-retro-bg dot-matrix relative crt-overlay overflow-y-auto py-8">
      <div className="scanline-effect"></div>

      {/* 헤더 */}
      <motion.div 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="w-full max-w-3xl mb-4 flex items-center justify-between z-10 px-2"
      >
        <button
          onClick={onBack}
          className="retro-btn text-xs font-bold flex items-center gap-1 bg-gray-600 text-white"
        >
          <ArrowLeft className="w-4 h-4" /> 뒤로가기
        </button>
        <span className="text-xs text-pixel-accent font-bold font-mono">STEP 02 : CHARACTER CREATE</span>
      </motion.div>

      {/* 메인 셋업 보드 */}
      <motion.div 
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-3xl retro-border p-6 bg-[#1e1e24] z-10 grid grid-cols-1 md:grid-cols-2 gap-8 relative"
      >
        {/* 네온 데코 */}
        <div className="absolute top-2 left-2 w-3 h-3 bg-pixel-primary"></div>
        <div className="absolute top-2 right-2 w-3 h-3 bg-pixel-accent"></div>

        {/* 1. 아바타 커스텀 & 아바타 스냅샷 */}
        <div className="space-y-6 flex flex-col items-center border-b-4 border-dashed border-pixel-gray md:border-b-0 md:border-r-4 md:pr-8 pb-6 md:pb-0">
          <h3 className="text-sm font-bold text-pixel-white tracking-widest self-start w-full border-b-2 border-pixel-gray pb-2">
            [01] 아바타 모델링
          </h3>

          {/* 아바타 렌더링 프레임 */}
          <div className="w-48 h-48 retro-border bg-black/60 flex items-center justify-center relative group">
            <PixelAvatar
              hairStyle={selectedHairStyle}
              hairColor={selectedHairColor}
              outfitColor={selectedOutfitColor}
              accessory={accessoryType}
              size={144}
            />
            {/* 전공 기호 배지 */}
            <div className="absolute bottom-2 right-2 bg-black/80 border-2 border-pixel-accent px-2 py-1 text-[10px] text-pixel-accent font-bold">
              {selectedMajor.avatarPlaceholder} {selectedMajor.name.substring(0,4)}
            </div>
          </div>

          <p className="text-[11px] text-pixel-light-gray text-center max-w-[240px] leading-relaxed font-mono">
            "<b>{selectedMajor.name}</b> 전공을 선택하셨습니다.<br />
            {selectedMajor.avatarStyle.description}"
          </p>

          {/* 캐릭터 이름 입력 */}
          <div className="w-full space-y-2">
            <label className="text-[11px] font-bold text-pixel-accent flex items-center gap-1">
              <User className="w-3.5 h-3.5" /> 캐릭터 이름 입력
            </label>
            <input
              type="text"
              value={charName}
              onChange={(e) => setCharName(e.target.value.slice(0, 8))}
              maxLength={8}
              className="w-full bg-black text-pixel-white p-3 text-sm font-bold border-4 border-black focus:outline-none focus:border-pixel-accent rounded-none font-mono"
              placeholder="최대 8글자"
            />
          </div>
        </div>

        {/* 2. 커스텀 팔레트 및 스탯 프리뷰 */}
        <div className="space-y-6">
          <h3 className="text-sm font-bold text-pixel-white tracking-widest border-b-2 border-pixel-gray pb-2">
            [02] 스탯 및 속성 설정
          </h3>

          {/* 파츠 설정 영역 */}
          <div className="space-y-4">
            {/* 머리 스타일 */}
            <div className="space-y-2">
              <span className="text-[10px] text-pixel-light-gray font-bold">● 머리 모양 선택</span>
              <div className="grid grid-cols-2 gap-2">
                {HAIR_STYLES.map((style) => (
                  <button
                    key={style.id}
                    onClick={() => setSelectedHairStyle(style.id)}
                    className={`p-2 text-xs font-bold border-2 text-center transition-all ${
                      selectedHairStyle === style.id
                        ? "border-pixel-accent bg-pixel-accent text-black"
                        : "border-black bg-black/40 text-pixel-light-gray hover:bg-black/60"
                    }`}
                  >
                    {style.label}
                  </button>
                ))}
              </div>
            </div>

            {/* 머리 색상 */}
            <div className="space-y-2">
              <span className="text-[10px] text-pixel-light-gray font-bold">● 헤어 컬러 픽셀</span>
              <div className="flex gap-2 justify-between">
                {HAIR_COLORS.map((color) => (
                  <button
                    key={color.hex}
                    onClick={() => setSelectedHairColor(color.hex)}
                    style={{ backgroundColor: color.hex }}
                    title={color.label}
                    className={`w-10 h-10 border-4 relative ${
                      selectedHairColor === color.hex ? "border-pixel-white scale-110 shadow-lg" : "border-black"
                    }`}
                  >
                    {selectedHairColor === color.hex && (
                      <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-pixel-accent border border-black"></span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* 옷 색상 */}
            <div className="space-y-2">
              <span className="text-[10px] text-pixel-light-gray font-bold">● 신입생 대표 의상 컬러</span>
              <div className="flex gap-2 justify-between">
                {OUTFIT_COLORS.map((color) => (
                  <button
                    key={color.hex}
                    onClick={() => setSelectedOutfitColor(color.hex)}
                    style={{ backgroundColor: color.hex }}
                    title={color.label}
                    className={`w-10 h-10 border-4 relative ${
                      selectedOutfitColor === color.hex ? "border-pixel-white scale-110 shadow-lg" : "border-black"
                    }`}
                  >
                    {selectedOutfitColor === color.hex && (
                      <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-pixel-accent border border-black"></span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 초기 스탯 바 시각화 (HP/MP 스타일) */}
          <div className="bg-black/40 p-4 border-4 border-black space-y-3">
            <h4 className="text-[11px] font-bold text-pixel-accent mb-2 flex items-center gap-1 font-mono">
              <ShieldAlert className="w-3.5 h-3.5" /> INITIAL STATS PREVIEW
            </h4>

            {/* 스탯 1: 전공 적합성 */}
            <div className="space-y-1">
              <div className="flex justify-between text-[10px] text-pixel-light-gray font-mono">
                <span>INT 전공 적합성</span>
                <span>0%</span>
              </div>
              <div className="pixel-bar-container">
                <div className="pixel-bar-fill bg-pixel-primary" style={{ width: "0%" }}></div>
              </div>
            </div>

            {/* 스탯 2: 비교과 스탯 */}
            <div className="space-y-1">
              <div className="flex justify-between text-[10px] text-pixel-light-gray font-mono">
                <span>EXP 비교과 스탯</span>
                <span>0%</span>
              </div>
              <div className="pixel-bar-container">
                <div className="pixel-bar-fill bg-pixel-secondary" style={{ width: "0%" }}></div>
              </div>
            </div>

            {/* 스탯 3: 네트워킹 */}
            <div className="space-y-1">
              <div className="flex justify-between text-[10px] text-pixel-light-gray font-mono">
                <span>CHA 네트워킹</span>
                <span>0%</span>
              </div>
              <div className="pixel-bar-container">
                <div className="pixel-bar-fill bg-purple-500" style={{ width: "0%" }}></div>
              </div>
            </div>

            {/* 스탯 4: 멘탈/체력 */}
            <div className="space-y-1">
              <div className="flex justify-between text-[10px] text-pixel-light-gray font-mono">
                <span>HP 멘탈 및 체력</span>
                <span className="text-pixel-primary">100%</span>
              </div>
              <div className="pixel-bar-container">
                <div className="pixel-bar-fill bg-pixel-danger" style={{ width: "100%" }}></div>
              </div>
            </div>

            {/* 스탯 5: 꿈 게이지 */}
            <div className="space-y-1">
              <div className="flex justify-between text-[10px] text-pixel-accent font-mono font-bold animate-pulse">
                <span className="flex items-center gap-1"><Award className="w-3.5 h-3.5" /> DREAM 꿈 게이지</span>
                <span>0%</span>
              </div>
              <div className="pixel-bar-container border-pixel-accent">
                <div className="pixel-bar-fill bg-[#f59e0b]" style={{ width: "0%" }}></div>
              </div>
            </div>
          </div>

          {/* 대학 입학하기 버튼 */}
          <div className="pt-2">
            <button
              onClick={handleStart}
              className="retro-btn retro-btn-primary text-xs font-bold w-full py-3.5 tracking-wider text-center"
            >
              대 학 입 학 하 기 (START GAME)
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
