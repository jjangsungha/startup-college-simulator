"use client";

import React from "react";
import { motion } from "framer-motion";

interface PixelAvatarProps {
  hairStyle: string;     // "style1" | "style2" | "style3" | "style4"
  hairColor: string;     // hex color
  outfitColor: string;   // hex color
  accessory?: string;     // "quantum", "keyboard" 등
  isBouncing?: boolean;
  className?: string;
  size?: number;
}

export default function PixelAvatar({
  hairStyle,
  hairColor,
  outfitColor,
  accessory = "none",
  isBouncing = true,
  className = "",
  size = 128
}: PixelAvatarProps) {
  
  // 16x16 픽셀 도트 매트릭스 그리기
  // 공통 피부색: #fcd34d (황토색/살구색 픽셀)
  // 눈: #000000, 볼터치: #f87171
  const skinColor = "#fde047"; // 노란빛 피부 (레트로 심슨/레고 도트 감성)
  const eyeColor = "#000000";
  const blushColor = "#f87171";

  // 머리 모양 픽셀 위치 정의 (16x16 격자, Y: 0~15, X: 0~15)
  // 0: 빈칸, 1: 머리카락, 2: 피부, 3: 눈, 4: 볼터치, 5: 옷, 6: 테두리/그림자
  const getAvatarMatrix = () => {
    // 기본 격자 초기화 (16줄 16칸)
    const matrix = Array(16).fill(0).map(() => Array(16).fill(0));

    // 1. 머리 테두리 및 형태 (Y: 2~7, X: 4~11)
    // 스타일별 머리카락 배치
    if (hairStyle === "style1") {
      // 숏컷 / 기본 헤어
      for (let y = 2; y <= 5; y++) {
        for (let x = 4; x <= 11; x++) matrix[y][x] = 1;
      }
      matrix[4][3] = 1; matrix[5][3] = 1; // 옆머리
      matrix[4][12] = 1; matrix[5][12] = 1;
    } else if (hairStyle === "style2") {
      // 장발
      for (let y = 2; y <= 5; y++) {
        for (let x = 4; x <= 11; x++) matrix[y][x] = 1;
      }
      // 양옆으로 길게 늘어진 머리
      for (let y = 4; y <= 10; y++) {
        matrix[y][3] = 1;
        matrix[y][4] = 1;
        matrix[y][11] = 1;
        matrix[y][12] = 1;
      }
    } else if (hairStyle === "style3") {
      // 뽀글머리 / 아프로 스타일
      for (let y = 1; y <= 6; y++) {
        for (let x = 3; x <= 12; x++) {
          if ((x === 3 || x === 12) && (y === 1 || y === 6)) continue;
          matrix[y][x] = 1;
        }
      }
    } else {
      // 삐침머리 / 스파이키
      for (let y = 2; y <= 5; y++) {
        for (let x = 4; x <= 11; x++) matrix[y][x] = 1;
      }
      // 삐침 추가
      matrix[1][4] = 1; matrix[1][8] = 1; matrix[1][11] = 1;
      matrix[2][3] = 1; matrix[2][12] = 1;
    }

    // 2. 얼굴 배치 (Y: 5~10, X: 5~10)
    for (let y = 5; y <= 9; y++) {
      for (let x = 5; x <= 10; x++) {
        matrix[y][x] = 2;
      }
    }
    // 귀 추가
    matrix[7][4] = 2;
    matrix[7][11] = 2;

    // 3. 앞머리 덮기 (Y: 4, X: 5~10)
    for (let x = 5; x <= 10; x++) {
      matrix[4][x] = 1;
    }
    // 이마 양끝에 비대칭 머리
    matrix[5][5] = 1;
    matrix[5][10] = 1;

    // 4. 눈동자 (Y: 7, X: 6, 9)
    matrix[7][6] = 3;
    matrix[7][9] = 3;

    // 5. 볼터치 (Y: 8, X: 5, 10)
    matrix[8][5] = 4;
    matrix[8][10] = 4;

    // 입 (Y: 8, X: 7-8)
    matrix[8][7] = 6;
    matrix[8][8] = 6;

    // 6. 목과 몸통 (Y: 10~14, X: 4~11)
    // 목
    matrix[10][7] = 2;
    matrix[10][8] = 2;
    
    // 옷/몸통
    for (let y = 11; y <= 14; y++) {
      for (let x = 4; x <= 11; x++) {
        matrix[y][x] = 5;
      }
    }
    // 팔 부분 디자인
    matrix[12][3] = 5; matrix[13][3] = 5;
    matrix[12][12] = 5; matrix[13][12] = 5;
    // 손
    matrix[14][3] = 2;
    matrix[14][12] = 2;

    return matrix;
  };

  const matrix = getAvatarMatrix();

  // 색상 맵핑
  const colorMap = (val: number) => {
    switch (val) {
      case 1: return hairColor;
      case 2: return skinColor;
      case 3: return eyeColor;
      case 4: return blushColor;
      case 5: return outfitColor;
      case 6: return "#000000"; // 입 등 검은 테두리
      default: return "transparent";
    }
  };

  // 16x16 격자 렌더링
  const pixelSize = 100 / 16; // 100% 대비 1칸 크기

  // 바운스 효과
  const bounceAnimation = {
    animate: isBouncing ? {
      y: [0, -4, 0],
    } : {},
    transition: {
      duration: 0.6,
      repeat: Infinity,
      ease: "easeInOut" as const
    }
  };

  return (
    <div 
      className={`relative inline-block select-none ${className}`} 
      style={{ width: size, height: size }}
    >
      <motion.svg
        viewBox="0 0 100 100"
        className="w-full h-full"
        {...bounceAnimation}
      >
        {/* 아바타 도트 렌더링 */}
        {matrix.map((row, y) =>
          row.map((val, x) => {
            if (val === 0) return null;
            return (
              <rect
                key={`${y}-${x}`}
                x={x * pixelSize}
                y={y * pixelSize}
                width={pixelSize + 0.1} // 미세한 틈 해결용 0.1 추가
                height={pixelSize + 0.1}
                fill={colorMap(val)}
              />
            );
          })
        )}

        {/* 7. 특수 양자 이펙트 (Quantum Orbit Qubit) */}
        {accessory === "quantum" && (
          <>
            {/* 궤도 점 */}
            <motion.circle
              cx="50"
              cy="50"
              r="40"
              fill="none"
              stroke="#60a5fa"
              strokeWidth="1.5"
              strokeDasharray="4 6"
              className="origin-center"
              animate={{ rotate: 360 }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" as const }}
            />
            {/* 궤도 도트 입자들 */}
            <motion.rect
              width="4"
              height="4"
              fill="#fbbf24"
              animate={{
                x: [10, 86, 86, 10, 10],
                y: [48, 48, 52, 52, 48]
              }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" as const }}
            />
            <motion.rect
              width="4"
              height="4"
              fill="#ec4899"
              animate={{
                x: [50, 46, 50, 54, 50],
                y: [10, 50, 90, 50, 10]
              }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "linear" as const }}
            />
          </>
        )}

        {/* 8. 키보드 이펙트 */}
        {accessory === "keyboard" && (
          <motion.g
            animate={{ y: [0, 1, 0] }}
            transition={{ duration: 0.5, repeat: Infinity }}
          >
            {/* 키보드 판 (Y: 13~15, X: 3~13) */}
            <rect x="20" y="80" width="60" height="12" fill="#374151" stroke="#000000" strokeWidth="2" />
            <rect x="25" y="83" width="8" height="4" fill="#10b981" />
            <rect x="37" y="83" width="8" height="4" fill="#f59e0b" />
            <rect x="49" y="83" width="22" height="4" fill="#e5e7eb" />
          </motion.g>
        )}
      </motion.svg>
    </div>
  );
}
