"use client";

import React from "react";
import { useGameState } from "../hooks/useGameState";
import LandingScreen from "../components/LandingScreen";
import GameBoard from "../components/GameBoard";
import EndingScreen from "../components/EndingScreen";

export default function Home() {
  const {
    step,
    selectedMajor,
    selectMajor,
    avatar,
    startCollege,
    stats,
    currentGrade,
    currentTurn,
    isJobSearching,
    jobSearchingTurns,
    historyLog,
    activeQuest,
    showMentalRestPopup,
    executeMentalRest,
    showStatWarningModal,
    warningStatName,
    handleCloseStatWarning,
    activeDialogueEvent,
    handleConfirmDialogueOption,
    lastChoiceFeedback,
    currentCards,
    selectCard,
    handleQuestComplete,
    resetGame
  } = useGameState();

  const handleStartFromWizard = (majorId: string, avatarInfo: {
    name: string;
    hairStyle: string;
    hairColor: string;
    outfitColor: string;
  }) => {
    selectMajor(majorId);
    startCollege(avatarInfo);
  };

  return (
    <>
      <main className="flex-1 w-full min-h-screen">
        {(step === "landing" || step === "setup") && (
          <LandingScreen onStartGame={handleStartFromWizard} />
        )}

        {step === "gameplay" && (
          <GameBoard
            selectedMajor={selectedMajor}
            avatar={avatar}
            stats={stats}
            currentGrade={currentGrade}
            currentTurn={currentTurn}
            isJobSearching={isJobSearching}
            jobSearchingTurns={jobSearchingTurns}
            currentCards={currentCards}
            activeQuest={activeQuest}
            showMentalRestPopup={showMentalRestPopup}
            showStatWarningModal={showStatWarningModal}
            warningStatName={warningStatName}
            onCloseStatWarning={handleCloseStatWarning}
            activeDialogueEvent={activeDialogueEvent}
            onConfirmDialogueOption={handleConfirmDialogueOption}
            lastChoiceFeedback={lastChoiceFeedback}
            onSelectCard={selectCard}
            onQuestComplete={handleQuestComplete}
            onExecuteMentalRest={executeMentalRest}
            historyLog={historyLog}
          />
        )}

        {step === "ending" && (
          <EndingScreen
            selectedMajor={selectedMajor}
            avatar={avatar}
            stats={stats}
            historyLog={historyLog}
            isJobSearching={isJobSearching}
            onRestart={resetGame}
          />
        )}
      </main>
    </>
  );
}
