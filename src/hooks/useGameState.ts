import { useState, useCallback } from "react";
import { Major, Choice, Quest, StatEffects, majorDataList } from "../data/majorData";

export interface AvatarInfo {
  name: string;
  hairStyle: string;
  hairColor: string;
  outfitColor: string;
}

export type GameStep = "landing" | "setup" | "gameplay" | "ending";

export interface HistoryLogItem {
  grade: number | string;
  turn: number;
  actionName: string;
  feedbackText: string;
  effects: StatEffects;
}

export interface DialogueOption {
  id: string;
  text: string;
  subText: string;
  effects: StatEffects;
  resultDescription: string;
}

export interface DialogueEvent {
  title: string;
  npcName: string;
  npcAvatar: string;
  situationText: string;
  cardName: string;
  options: DialogueOption[];
}

export const useGameState = () => {
  const [step, setStep] = useState<GameStep>("landing");
  const [selectedMajor, setSelectedMajor] = useState<Major>(majorDataList[0]);
  const [avatar, setAvatar] = useState<AvatarInfo>({
    name: "새내기",
    hairStyle: "style1",
    hairColor: "#4a3b32",
    outfitColor: "#10b981"
  });

  // 스탯 데이터
  const [stats, setStats] = useState({
    majorAptitude: 0,
    extracurricular: 0,
    networking: 0,
    mental: 100,
    dreamGauge: 0
  });

  // 진행 상태
  const [currentGrade, setCurrentGrade] = useState<number>(1);
  const [currentTurn, setCurrentTurn] = useState<number>(1);
  const [isJobSearching, setIsJobSearching] = useState<boolean>(false);
  const [jobSearchingTurns, setJobSearchingTurns] = useState<number>(0);
  
  // 히스토리 로그
  const [historyLog, setHistoryLog] = useState<HistoryLogItem[]>([]);

  // 팝업 및 피드백 상태
  const [activeQuest, setActiveQuest] = useState<Quest | null>(null);
  const [showMentalRestPopup, setShowMentalRestPopup] = useState<boolean>(false);
  
  // [위험 경고 시스템] 모달 상태
  const [showStatWarningModal, setShowStatWarningModal] = useState<boolean>(false);
  const [warningStatName, setWarningStatName] = useState<string>("HP 멘탈 및 체력");
  const [hasTriggeredWarning, setHasTriggeredWarning] = useState<boolean>(false);

  // [비주얼 노벨 대화 선택지] 팝업 모달 상태
  const [activeDialogueEvent, setActiveDialogueEvent] = useState<DialogueEvent | null>(null);
  const [pendingChoice, setPendingChoice] = useState<Choice | null>(null);

  const [lastChoiceFeedback, setLastChoiceFeedback] = useState<{
    choiceName: string;
    effects: StatEffects;
    description: string;
  } | null>(null);

  // 이번 턴에 고를 수 있는 카드 선택지 3개
  const [currentCards, setCurrentCards] = useState<Choice[]>([]);

  // 게임 초기화
  const resetGame = useCallback(() => {
    setStep("landing");
    setStats({
      majorAptitude: 0,
      extracurricular: 0,
      networking: 0,
      mental: 100,
      dreamGauge: 0
    });
    setCurrentGrade(1);
    setCurrentTurn(1);
    setIsJobSearching(false);
    setJobSearchingTurns(0);
    setHistoryLog([]);
    setActiveQuest(null);
    setShowMentalRestPopup(false);
    setShowStatWarningModal(false);
    setHasTriggeredWarning(false);
    setActiveDialogueEvent(null);
    setPendingChoice(null);
    setLastChoiceFeedback(null);
  }, []);

  // 학과 선택 후 셋업 단계 진입
  const selectMajor = useCallback((majorId: string) => {
    const major = majorDataList.find((m) => m.id === majorId) || majorDataList[0];
    setSelectedMajor(major);
    setStep("setup");
  }, []);

  // 캐릭터 셋업 완료 후 본 게임 시작
  const startCollege = useCallback((avatarInfo: AvatarInfo) => {
    setAvatar(avatarInfo);
    setStep("gameplay");
    
    // 1학년 1턴 카드 셋업
    const firstGradeChoices = selectedMajor.choices[1] || selectedMajor.choices[1];
    const shuffled = [...firstGradeChoices].sort(() => 0.5 - Math.random());
    setCurrentCards(shuffled.slice(0, 3));
  }, [selectedMajor]);

  // 다음 턴 카드 갱신
  const refreshCards = useCallback((grade: number, jobSearching: boolean) => {
    if (jobSearching) {
      const choices = selectedMajor.jobSearchingChoices;
      const shuffled = [...choices].sort(() => 0.5 - Math.random());
      setCurrentCards(shuffled.slice(0, 3));
    } else {
      const choices = selectedMajor.choices[grade] || selectedMajor.choices[1];
      const shuffled = [...choices].sort(() => 0.5 - Math.random());
      setCurrentCards(shuffled.slice(0, 3));
    }
  }, [selectedMajor]);

  // 퀘스트 체크 로직
  const checkQuestTrigger = useCallback((grade: number, currentStats: typeof stats) => {
    if (grade < 2) return null;
    const availableQuests = selectedMajor.quests.filter((q) => q.grade === grade);
    
    for (const quest of availableQuests) {
      const alreadyDone = historyLog.some((log) => log.actionName === `[QUEST] ${quest.name}`);
      if (alreadyDone) continue;

      const cond = quest.conditions;
      let isMet = true;

      if (cond.majorAptitude && currentStats.majorAptitude < cond.majorAptitude) isMet = false;
      if (cond.extracurricular && currentStats.extracurricular < cond.extracurricular) isMet = false;
      if (cond.networking && currentStats.networking < cond.networking) isMet = false;

      if (isMet) {
        return quest;
      }
    }
    return null;
  }, [selectedMajor, historyLog]);

  // 턴 진행 로직
  const advanceTurn = useCallback((currentStats: typeof stats) => {
    if (currentStats.dreamGauge >= 100) {
      setStep("ending");
      return;
    }

    const isMentalLow = currentStats.mental <= 35;
    const forceTriggerOnTurn = (currentGrade >= 2 && currentTurn >= 2 && !hasTriggeredWarning);

    if ((isMentalLow || forceTriggerOnTurn) && !hasTriggeredWarning) {
      setHasTriggeredWarning(true);
      setWarningStatName(currentStats.mental <= 35 ? "HP 멘탈 및 체력" : "학업 스트레스 & 멘탈 수치");
      setShowStatWarningModal(true);
      return;
    }

    if (currentStats.mental <= 0) {
      setShowMentalRestPopup(true);
      return;
    }

    if (isJobSearching) {
      const nextJobTurn = jobSearchingTurns + 1;
      if (nextJobTurn > 5) {
        setStep("ending");
      } else {
        setJobSearchingTurns(nextJobTurn);
        refreshCards(4, true);
      }
    } else {
      const nextTurn = currentTurn + 1;
      if (nextTurn > 5) {
        const nextGrade = currentGrade + 1;
        if (nextGrade > 4) {
          setIsJobSearching(true);
          setJobSearchingTurns(1);
          refreshCards(4, true);
        } else {
          setCurrentGrade(nextGrade);
          setCurrentTurn(1);
          refreshCards(nextGrade, false);

          const triggeredQuest = checkQuestTrigger(nextGrade, currentStats);
          if (triggeredQuest) {
            setActiveQuest(triggeredQuest);
          }
        }
      } else {
        setCurrentTurn(nextTurn);
        refreshCards(currentGrade, false);

        const triggeredQuest = checkQuestTrigger(currentGrade, currentStats);
        if (triggeredQuest) {
          setActiveQuest(triggeredQuest);
        }
      }
    }
  }, [currentGrade, currentTurn, isJobSearching, jobSearchingTurns, refreshCards, checkQuestTrigger, hasTriggeredWarning]);

  // 🎯 인공적 스탯 수치 제거! 자연스러운 인간적 캠퍼스 대화 선택지 생성기!
  const triggerDialogueForCard = (choice: Choice): DialogueEvent => {
    const isAcademic = choice.type.includes("전공") || choice.type.includes("기초") || choice.type.includes("심화") || choice.type.includes("핵심");
    const isExtracurricular = choice.type.includes("비교과") || choice.type.includes("공모전") || choice.type.includes("행사") || choice.type.includes("봉사");
    const isIndustry = choice.type.includes("산학") || choice.type.includes("인턴") || choice.type.includes("연구") || choice.type.includes("취업");

    let npcTitle = "👨‍🏫 전공 지도 교수님";
    let npcEmoji = "👨‍🏫";

    let situationText = "";
    let option1Text = "";
    let option1Sub = "";
    let option2Text = "";
    let option2Sub = "";

    if (isAcademic) {
      npcTitle = "전공 지도 교수님";
      npcEmoji = "👨‍🏫";
      situationText = `"[${choice.name}] 수업 중 교수님이 다가와 다정하게 물어보십니다: '${choice.description} 이번 과제를 어떤 관점에서 깊이 있게 풀어가겠습니까?'"`;
      
      option1Text = `① "교수님! 관련 원리와 최신 연구 내용까지 깊이 파고들어 정밀한 심화 과제로 완성하겠습니다!"`;
      option1Sub = "💡 [도전적 심화 연구 방향 선택]";

      option2Text = `② "교수님, 기본 핵심 개념을 확실하게 검증하고 동기들과 도서관 스터디룸에서 같이 복습하겠습니다."`;
      option2Sub = "💡 [협동 및 내실 스터디 방향 선택]";
    } else if (isExtracurricular) {
      npcTitle = "학부 활동 대표 동기";
      npcEmoji = "🏆";
      situationText = `"[${choice.name}] 진행 현장에서 동기 학우가 다가옵니다: '${choice.description} 이번 우리 팀 활동 역할을 어떻게 나눌까?'"`;

      option1Text = `① "우리가 총대를 메고 창의적인 아이디어를 적극 적용해서 상을 타자!"`;
      option1Sub = "💡 [도전적 팀 리더십 역할 선택]";

      option2Text = `② "팀원들 컨디션도 챙기면서 든든하게 핵심 실무 서포트 역할을 해낼게."`;
      option2Sub = "💡 [안정적 실무 서포트 역할 선택]";
    } else if (isIndustry) {
      npcTitle = "현업 산학 전문위원";
      npcEmoji = "💼";
      situationText = `"[${choice.name}] 실무 현장, 현업 멘토가 조언을 건넵니다: '${choice.description} 이번 결과물을 채용 포트폴리오로 발전시켜 볼까요?'"`;

      option1Text = `① "네! 실전 포트폴리오로 가공해서 정식 서류에 출사표를 던지겠습니다!"`;
      option1Sub = "💡 [실전 커리어 출사표 선택]";

      option2Text = `② "실무 지식을 차근차근 검토하면서 내실을 더욱 탄탄하게 다지겠습니다."`;
      option2Sub = "💡 [탄탄한 내실 다지기 선택]";
    } else {
      npcTitle = "캠퍼스 절친 학우";
      npcEmoji = "☕";
      situationText = `"[${choice.name}] 공강 시간, 절친이 웃으며 다가옵니다: '${choice.description} 오늘 남는 시간에 뭐 하면서 보낼래?'"`;

      option1Text = `① "오늘은 시원하게 카페 테라스에서 커피 마시면서 맛집 투어 가자!"`;
      option1Sub = "💡 [피로 해소 & 힐링 선택]";

      option2Text = `② "도서관 스터디룸에서 같이 커피 마시면서 오늘 수업 노트 정리하자!"`;
      option2Sub = "💡 [알찬 스터디 선택]";
    }

    return {
      title: `${npcEmoji} [${choice.name}] 대화 탐구`,
      npcName: npcTitle,
      npcAvatar: npcEmoji,
      situationText: situationText,
      cardName: choice.name,
      options: [
        {
          id: "opt_1",
          text: option1Text,
          subText: option1Sub,
          effects: {
            majorAptitude: choice.effects.majorAptitude ? choice.effects.majorAptitude + 5 : undefined,
            extracurricular: choice.effects.extracurricular ? choice.effects.extracurricular + 5 : undefined,
            networking: choice.effects.networking ? choice.effects.networking + 5 : undefined,
            mental: -10,
            dreamGauge: (choice.effects.dreamGauge || 0) + 5
          },
          resultDescription: `[${choice.name}] 과제에서 깊이 있는 탐구를 수행하여 뛰어난 성과를 거두었습니다!`
        },
        {
          id: "opt_2",
          text: option2Text,
          subText: option2Sub,
          effects: {
            majorAptitude: choice.effects.majorAptitude || undefined,
            extracurricular: choice.effects.extracurricular || undefined,
            networking: (choice.effects.networking || 0) + 5,
            mental: 12,
            dreamGauge: choice.effects.dreamGauge || undefined
          },
          resultDescription: `[${choice.name}] 과제를 안정적인 페이스로 완수하여 실무 기초를 단단히 다졌습니다.`
        }
      ]
    };
  };

  // 1. 카드 클릭 시 바로 대화 팝업 띄우기
  const selectCard = useCallback((choice: Choice) => {
    setPendingChoice(choice);
    const dialogueEvt = triggerDialogueForCard(choice);
    setActiveDialogueEvent(dialogueEvt);
  }, []);

  // 2. 비주얼 노벨 대화 팝업에서 선택지 1번 or 2번 결정 클릭 시!
  const handleConfirmDialogueOption = useCallback((option: DialogueOption) => {
    const choice = pendingChoice;
    setActiveDialogueEvent(null);
    setPendingChoice(null);

    const appliedEffects = option.effects;
    const actionTitle = choice ? `${choice.name} (${option.id === "opt_1" ? "심화 도전" : "안정 밸런스"})` : "전공 활동 진행";

    setLastChoiceFeedback({
      choiceName: actionTitle,
      effects: appliedEffects,
      description: option.resultDescription
    });

    const newStats = {
      majorAptitude: Math.min(100, stats.majorAptitude + ((appliedEffects.majorAptitude || 0) > 0 ? (appliedEffects.majorAptitude || 0) : 0)),
      extracurricular: Math.min(100, stats.extracurricular + ((appliedEffects.extracurricular || 0) > 0 ? (appliedEffects.extracurricular || 0) : 0)),
      networking: Math.max(0, Math.min(100, stats.networking + (appliedEffects.networking || 0))),
      mental: Math.max(0, Math.min(100, stats.mental + (appliedEffects.mental || 0))),
      dreamGauge: Math.max(0, Math.min(100, stats.dreamGauge + (appliedEffects.dreamGauge || 0)))
    };
    
    setStats(newStats);

    const gradeStr = isJobSearching ? "취준기" : `${currentGrade}학년`;
    const effectTexts: string[] = [];
    if (appliedEffects.majorAptitude) effectTexts.push(`전공 +${appliedEffects.majorAptitude}%`);
    if (appliedEffects.extracurricular) effectTexts.push(`비교과 +${appliedEffects.extracurricular}%`);
    if (appliedEffects.networking) effectTexts.push(`네트워킹 ${appliedEffects.networking > 0 ? "+" : ""}${appliedEffects.networking}%`);
    if (appliedEffects.mental) effectTexts.push(`멘탈 ${appliedEffects.mental > 0 ? "+" : ""}${appliedEffects.mental}%`);
    if (appliedEffects.dreamGauge) effectTexts.push(`꿈 게이지 +${appliedEffects.dreamGauge}%`);

    const logItem: HistoryLogItem = {
      grade: gradeStr,
      turn: isJobSearching ? jobSearchingTurns : currentTurn,
      actionName: actionTitle,
      feedbackText: effectTexts.join(", "),
      effects: appliedEffects
    };
    setHistoryLog((prev) => [...prev, logItem]);

    advanceTurn(newStats);
  }, [pendingChoice, stats, currentGrade, currentTurn, isJobSearching, jobSearchingTurns, advanceTurn]);

  // 위험 경고 팝업 닫기
  const handleCloseStatWarning = useCallback(() => {
    setShowStatWarningModal(false);
    setStats((prev) => ({
      ...prev,
      mental: Math.min(100, prev.mental + 20)
    }));
  }, []);

  // 강제 휴식 실행 핸들러
  const executeMentalRest = useCallback(() => {
    setShowMentalRestPopup(false);

    const recoveryEffects = { mental: 30 };
    const newStats = {
      ...stats,
      mental: 30
    };
    setStats(newStats);

    const gradeStr = isJobSearching ? "취준기" : `${currentGrade}학년`;
    const logItem: HistoryLogItem = {
      grade: gradeStr,
      turn: isJobSearching ? jobSearchingTurns : currentTurn,
      actionName: "[강제 휴식] 번아웃 극복 턴",
      feedbackText: "멘탈 +30% 회복 (탈진으로 인한 강제 충전)",
      effects: recoveryEffects
    };
    setHistoryLog((prev) => [...prev, logItem]);

    advanceTurn(newStats);
  }, [stats, currentGrade, currentTurn, isJobSearching, jobSearchingTurns, advanceTurn]);

  // 퀘스트 성공 핸들러
  const handleQuestComplete = useCallback((quest: Quest) => {
    setActiveQuest(null);

    const newStats = {
      majorAptitude: Math.min(100, stats.majorAptitude + ((quest.rewards.majorAptitude || 0) > 0 ? (quest.rewards.majorAptitude || 0) : 0)),
      extracurricular: Math.min(100, stats.extracurricular + ((quest.rewards.extracurricular || 0) > 0 ? (quest.rewards.extracurricular || 0) : 0)),
      networking: Math.max(0, Math.min(100, stats.networking + (quest.rewards.networking || 0))),
      mental: Math.max(0, Math.min(100, stats.mental + (quest.rewards.mental || 0))),
      dreamGauge: Math.max(0, Math.min(100, stats.dreamGauge + (quest.rewards.dreamGauge || 0)))
    };
    setStats(newStats);

    const gradeStr = isJobSearching ? "취준기" : `${currentGrade}학년`;
    const effectTexts: string[] = [];
    if (quest.rewards.majorAptitude) effectTexts.push(`전공 +${quest.rewards.majorAptitude}%`);
    if (quest.rewards.extracurricular) effectTexts.push(`비교과 +${quest.rewards.extracurricular}%`);
    if (quest.rewards.networking) effectTexts.push(`네트워킹 +${quest.rewards.networking}%`);
    if (quest.rewards.dreamGauge) effectTexts.push(`꿈 게이지 +${quest.rewards.dreamGauge}%`);

    const logItem: HistoryLogItem = {
      grade: gradeStr,
      turn: isJobSearching ? jobSearchingTurns : currentTurn,
      actionName: `[QUEST] ${quest.name}`,
      feedbackText: `퀘스트 성공! ${effectTexts.join(", ")}`,
      effects: quest.rewards
    };
    setHistoryLog((prev) => [...prev, logItem]);

    if (newStats.dreamGauge >= 100) {
      setStep("ending");
    }
  }, [stats, currentGrade, currentTurn, isJobSearching, jobSearchingTurns]);

  return {
    step,
    setStep,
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
    setActiveQuest,
    showMentalRestPopup,
    executeMentalRest,
    showStatWarningModal,
    warningStatName,
    handleCloseStatWarning,
    activeDialogueEvent,
    handleConfirmDialogueOption,
    lastChoiceFeedback,
    setLastChoiceFeedback,
    currentCards,
    selectCard,
    handleQuestComplete,
    resetGame
  };
};
