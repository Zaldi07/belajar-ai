import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  DID_YOU_KNOW_CARDS,
  MASCOT_DIALOGUES,
  QUEUE_STAGE_2,
  QUEUE_STAGE_4,
  TRASH_CATALOG,
  type ConveyorItem,
  type TrashCategory,
} from "../data/learningData";
import type { TrashMLModel } from "../utils/mlModel";
import { sfx } from "../utils/soundFx";
import { DidYouKnowOverlay, MascotDialogueOverlay } from "./Overlays";
import { IconArrowRight, IconClose } from "./Icons";
import { InteractiveBin } from "./InteractiveBin";

interface FlyingSprite {
  id: number;
  image: string;
  alt: string;
  sx: number;
  sy: number;
  mx: number;
  my: number;
  ex: number;
  ey: number;
  dx: number;
  dy: number;
  size: number;
  rotMid: number;
  rotEnd: number;
  duration: number;
}

function FlyingTrashSprite({
  sprite,
  onFinish,
}: {
  sprite: FlyingSprite;
  onFinish: (id: number) => void;
}) {
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    const el = imgRef.current;
    if (!el) return;

    const anim = el.animate(
      [
        {
          transform: `translate3d(${sprite.sx}px, ${sprite.sy}px, 0) scale(1) rotate(0deg)`,
          opacity: 1,
          offset: 0,
        },
        {
          transform: `translate3d(${sprite.mx}px, ${sprite.my}px, 0) scale(0.92) rotate(${sprite.rotMid}deg)`,
          opacity: 1,
          offset: 0.36,
        },
        {
          transform: `translate3d(${sprite.ex}px, ${sprite.ey}px, 0) scale(0.56) rotate(${sprite.rotEnd}deg)`,
          opacity: 1,
          offset: 0.72,
        },
        {
          transform: `translate3d(${sprite.dx}px, ${sprite.dy}px, 0) scale(0.36) rotate(${sprite.rotEnd * 1.15}deg)`,
          opacity: 0,
          offset: 1,
        },
      ],
      {
        duration: sprite.duration,
        easing: "cubic-bezier(0.24, 0.48, 0.42, 0.96)",
        fill: "forwards",
      }
    );

    const handleDone = () => onFinish(sprite.id);
    anim.addEventListener("finish", handleDone);
    return () => {
      anim.removeEventListener("finish", handleDone);
      anim.cancel();
    };
  }, [sprite, onFinish]);

  return (
    <img
      ref={imgRef}
      src={sprite.image}
      alt={sprite.alt}
      className="flying-trash-sprite"
      style={{
        width: `${sprite.size}px`,
        height: `${sprite.size}px`,
        marginLeft: `${-sprite.size / 2}px`,
        marginTop: `${-sprite.size / 2}px`,
      }}
      draggable={false}
    />
  );
}

interface GameStageProps {
  level: number;
  ml: TrashMLModel;
  totalTrained: number;
  doneLevels: Set<number>;
  modalOpen: boolean;
  onModelChange: () => void;
  onResetModel: () => void;
  onCompleteLevel: (level: number) => void;
  onNavigateLevel: (level: number) => void;
  onOpenFinishModal: () => void;
}

function buildQueueForLevel(lvl: number): ConveyorItem[] {
  if (lvl === 4) {
    return QUEUE_STAGE_4.map((entry) => {
      const base = TRASH_CATALOG.find((c) => c.id === entry.baseId)!;
      return { ...base, displayName: entry.label, displayHint: entry.hint };
    });
  }
  return QUEUE_STAGE_2.map((id) => {
    const base = TRASH_CATALOG.find((c) => c.id === id)!;
    return { ...base, displayName: base.name, displayHint: base.hint };
  });
}

export function GameStage({
  level,
  ml,
  totalTrained,
  doneLevels,
  modalOpen,
  onModelChange,
  onResetModel,
  onCompleteLevel,
  onNavigateLevel,
  onOpenFinishModal,
}: GameStageProps) {
  const [substage, setSubstage] = useState<"conveyor" | "results">("conveyor");
  const [queuePos, setQueuePos] = useState(0);
  const [levelSortCount, setLevelSortCount] = useState(0);
  const [isBusy, setIsBusy] = useState(false);

  // Mascot, DYK & Milestone overlays
  const [dialogueLines, setDialogueLines] = useState<string[] | null>(null);
  const [dykText, setDykText] = useState<string | null>(null);
  const [milestoneCount, setMilestoneCount] = useState<number | null>(null);
  const dlgCallbackRef = useRef<(() => void) | null>(null);
  const dykCallbackRef = useRef<(() => void) | null>(null);
  const seenDialoguesRef = useRef<Set<string>>(new Set());
  const seenDykRef = useRef<Set<string>>(new Set());

  // Conveyor animations & drag
  const [polaroidStyle, setPolaroidStyle] = useState<React.CSSProperties>({
    transition: "none",
    transform: "translate3d(0, 0, 0) scale(1)",
    opacity: 1,
  });
  const [isDragging, setIsDragging] = useState(false);
  const [dragVisual, setDragVisual] = useState<{
    x: number;
    y: number;
    rot: number;
    size: number;
  } | null>(null);
  const [hoverBin, setHoverBin] = useState<TrashCategory | null>(null);
  const [openBin, setOpenBin] = useState<TrashCategory | null>(null);
  const [isNodding, setIsNodding] = useState(false);
  const [eatingBin, setEatingBin] = useState<TrashCategory | null>(null);
  const [counterPop, setCounterPop] = useState(false);
  const [binCounts, setBinCounts] = useState<Record<TrashCategory, number>>({
    anorganik: 0,
    organik: 0,
  });
  const [burstKeys, setBurstKeys] = useState<Record<TrashCategory, number>>({
    anorganik: 0,
    organik: 0,
  });
  const [flyingSprites, setFlyingSprites] = useState<FlyingSprite[]>([]);
  const nextSpriteIdRef = useRef(1);
  const fxTimersRef = useRef<number[]>([]);

  // Level 3 autoscan state
  const [autoscanIdx, setAutoscanIdx] = useState(0);
  const [scanLaserVisible, setScanLaserVisible] = useState(false);
  const [autoscanStatus, setAutoscanStatus] = useState(
    "Rubo sedang memindai sampah..."
  );
  const [autoscanConf, setAutoscanConf] = useState(50);
  const [autoscanBubble, setAutoscanBubble] = useState<string | null>(null);
  const autoscanTimerRef = useRef<number | null>(null);

  // Results & Inspector state
  const [resultsFilter, setResultsFilter] = useState<TrashCategory>("organik");
  const [selectedInspectId, setSelectedInspectId] = useState("apel");
  const [hasInspected, setHasInspected] = useState(false);
  const [autoscanDone, setAutoscanDone] = useState(false);

  // Refs for drag-and-drop & parabolic trajectory anchors
  const conveyorStageRef = useRef<HTMLDivElement | null>(null);
  const polaroidRef = useRef<HTMLDivElement | null>(null);
  const activePhotoImgRef = useRef<HTMLImageElement | null>(null);
  const dragSpriteRef = useRef<HTMLImageElement | null>(null);
  const binAnoRef = useRef<HTMLButtonElement | null>(null);
  const binOrgRef = useRef<HTMLButtonElement | null>(null);
  const binAnoMouthRef = useRef<HTMLSpanElement | null>(null);
  const binOrgMouthRef = useRef<HTMLSpanElement | null>(null);
  const dragStateRef = useRef<{
    active: boolean;
    pid: number | null;
    sx: number;
    sy: number;
    baseX: number;
    baseY: number;
    size: number;
  }>({ active: false, pid: null, sx: 0, sy: 0, baseX: 0, baseY: 0, size: 112 });

  const clearFxTimers = useCallback(() => {
    for (const id of fxTimersRef.current) {
      window.clearTimeout(id);
    }
    fxTimersRef.current = [];
  }, []);

  const scheduleFx = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(() => {
      fxTimersRef.current = fxTimersRef.current.filter((t) => t !== id);
      fn();
    }, ms);
    fxTimersRef.current.push(id);
    return id;
  }, []);

  const handleSpriteFinish = useCallback((spriteId: number) => {
    setFlyingSprites((prev) => prev.filter((s) => s.id !== spriteId));
  }, []);

  const launchTrashToBin = useCallback(
    (
      item: { image: string; name: string },
      chosenBin: TrashCategory,
      options?: {
        fromRect?: DOMRect | null;
        fromDrag?: boolean;
        onImpact?: () => void;
        onComplete?: () => void;
      }
    ) => {
      const isOrg = chosenBin === "organik";
      const stageEl = conveyorStageRef.current;
      const mouthEl = isOrg ? binOrgMouthRef.current : binAnoMouthRef.current;
      const fromRect =
        options?.fromRect ?? activePhotoImgRef.current?.getBoundingClientRect();

      const prefersReduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const duration = prefersReduced ? 170 : options?.fromDrag ? 330 : 460;

      if (stageEl && mouthEl && fromRect && fromRect.width > 0) {
        const stageRect = stageEl.getBoundingClientRect();
        const mouthRect = mouthEl.getBoundingClientRect();

        const size = Math.min(Math.max(fromRect.width, 84), 126);
        const sx = fromRect.left + fromRect.width / 2 - stageRect.left;
        const sy = fromRect.top + fromRect.height / 2 - stageRect.top;
        const ex = mouthRect.left + mouthRect.width / 2 - stageRect.left;
        const ey = mouthRect.top + mouthRect.height / 2 - stageRect.top;

        const lift = prefersReduced ? 12 : options?.fromDrag ? 26 : 72;
        const mx = sx + (ex - sx) * 0.46;
        const my = Math.min(sy, ey) - lift;
        const dx = ex;
        const dy = ey + 58;
        const dirSign = isOrg ? 1 : -1;

        const sprite: FlyingSprite = {
          id: nextSpriteIdRef.current++,
          image: item.image,
          alt: item.name,
          sx,
          sy,
          mx,
          my,
          ex,
          ey,
          dx,
          dy,
          size,
          rotMid: prefersReduced ? 0 : dirSign * 16,
          rotEnd: prefersReduced ? 0 : dirSign * 28,
          duration,
        };
        setFlyingSprites((prev) => [...prev, sprite]);
      }

      setOpenBin(chosenBin);

      const impactMs = Math.round(duration * 0.66);
      scheduleFx(() => {
        sfx.drop(isOrg);
        setEatingBin(chosenBin);
        setIsNodding(true);
        setBinCounts((prev) => ({ ...prev, [chosenBin]: prev[chosenBin] + 1 }));
        setBurstKeys((prev) => ({ ...prev, [chosenBin]: prev[chosenBin] + 1 }));
        options?.onImpact?.();
      }, impactMs);

      scheduleFx(() => {
        setEatingBin((prev) => (prev === chosenBin ? null : prev));
        setIsNodding(false);
      }, impactMs + 280);

      scheduleFx(() => {
        setOpenBin((prev) => (prev === chosenBin ? null : prev));
        options?.onComplete?.();
      }, duration + 40);

      return duration;
    },
    [scheduleFx]
  );

  const stopAutoscan = useCallback(() => {
    if (autoscanTimerRef.current !== null) {
      window.clearTimeout(autoscanTimerRef.current);
      autoscanTimerRef.current = null;
    }
    setScanLaserVisible(false);
  }, []);

  const showMascotDialogue = useCallback(
    (key: string, lines: string[], onDone?: () => void) => {
      if (seenDialoguesRef.current.has(key)) {
        onDone?.();
        return;
      }
      seenDialoguesRef.current.add(key);
      dlgCallbackRef.current = onDone ?? null;
      setDialogueLines(lines);
    },
    []
  );

  const showDidYouKnow = useCallback(
    (key: string, text: string, onDone?: () => void) => {
      if (seenDykRef.current.has(key)) {
        onDone?.();
        return;
      }
      seenDykRef.current.add(key);
      dykCallbackRef.current = onDone ?? null;
      setDykText(text);
    },
    []
  );

  const openResultsSubstage = useCallback(
    (withInspector: boolean) => {
      stopAutoscan();
      setSubstage("results");
      setResultsFilter("organik");

      if (!withInspector && level === 3) {
        const report = ml.evaluateAll();
        const lines =
          report.accuracy === 100
            ? MASCOT_DIALOGUES.level3AfterGood
            : MASCOT_DIALOGUES.level3AfterMistake;
        showMascotDialogue(
          `l3_after_${report.accuracy === 100 ? "ok" : "err"}`,
          lines
        );
      }
    },
    [level, ml, showMascotDialogue, stopAutoscan]
  );

  const startAutoscanLoop = useCallback(() => {
    stopAutoscan();
    clearFxTimers();
    setScanLaserVisible(true);
    let idx = 0;

    const stepScan = () => {
      if (idx >= TRASH_CATALOG.length) {
        stopAutoscan();
        setAutoscanDone(true);
        autoscanTimerRef.current = window.setTimeout(() => {
          openResultsSubstage(false);
        }, 380);
        return;
      }

      setAutoscanIdx(idx);
      const curr = TRASH_CATALOG[idx];
      const pred = ml.predict(curr);
      const chosenText =
        pred.predictedBin === "organik" ? "Organik" : "Anorganik";

      setPolaroidStyle({
        transition: "none",
        transform: "translate3d(-44px, 0, 0) scale(0.92)",
        opacity: 0,
      });

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setPolaroidStyle({
            transition: "transform 0.2s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.18s ease",
            transform: "translate3d(0, 0, 0) scale(1)",
            opacity: 1,
          });
        });
      });

      setAutoscanBubble(`${pred.confidence}% ${chosenText.toUpperCase()}`);
      setAutoscanStatus(
        `${curr.name} → Diprediksi ${chosenText} (${pred.confidence}%)`
      );
      setAutoscanConf(pred.confidence);
      sfx.click();

      autoscanTimerRef.current = window.setTimeout(() => {
        const fromRect =
          activePhotoImgRef.current?.getBoundingClientRect() ?? null;
        setPolaroidStyle({
          transition: "opacity 0.1s ease, transform 0.12s ease",
          transform: "translate3d(0, 0, 0) scale(0.9)",
          opacity: 0,
        });
        launchTrashToBin(curr, pred.predictedBin, { fromRect });
        idx += 1;
        autoscanTimerRef.current = window.setTimeout(stepScan, 520);
      }, 640);
    };

    stepScan();
  }, [clearFxTimers, launchTrashToBin, ml, openResultsSubstage, stopAutoscan]);

  // Setup level on mount or level change
  useEffect(() => {
    stopAutoscan();
    clearFxTimers();
    setDialogueLines(null);
    setDykText(null);
    setMilestoneCount(null);
    dlgCallbackRef.current = null;
    dykCallbackRef.current = null;
    setIsBusy(false);
    setQueuePos(0);
    setLevelSortCount(0);
    setAutoscanIdx(0);
    setAutoscanBubble(null);
    setHasInspected(false);
    setAutoscanDone(false);
    setHoverBin(null);
    setDragVisual(null);
    setIsDragging(false);
    setOpenBin(null);
    setEatingBin(null);
    setIsNodding(false);
    setBinCounts({ anorganik: 0, organik: 0 });
    setBurstKeys({ anorganik: 0, organik: 0 });
    setFlyingSprites([]);
    setPolaroidStyle({
      transition: "none",
      transform: "translate3d(0, 0, 0) scale(1)",
      opacity: 1,
    });

    if (level === 2) {
      setSubstage("conveyor");
      showMascotDialogue("l2_intro", MASCOT_DIALOGUES.level2Intro);
    } else if (level === 3) {
      setSubstage("conveyor");
      showMascotDialogue("l3_intro", MASCOT_DIALOGUES.level3Intro, () => {
        startAutoscanLoop();
      });
    } else if (level === 4) {
      setSubstage("conveyor");
      showDidYouKnow("dyk_env", DID_YOU_KNOW_CARDS.environmentFact, () => {
        showMascotDialogue("l4_intro", MASCOT_DIALOGUES.level4Intro);
      });
    } else if (level === 6) {
      setSubstage("results");
      setResultsFilter("organik");
      showMascotDialogue("l6_intro", MASCOT_DIALOGUES.level6Intro);
    } else if (level === 8) {
      setSubstage("conveyor");
      showMascotDialogue("l8_intro", MASCOT_DIALOGUES.level8Intro);
    }

    return () => {
      stopAutoscan();
      clearFxTimers();
    };
  }, [
    clearFxTimers,
    level,
    showDidYouKnow,
    showMascotDialogue,
    startAutoscanLoop,
    stopAutoscan,
  ]);

  const queue = useMemo(() => buildQueueForLevel(level), [level]);

  const activeItem: ConveyorItem =
    level === 3
      ? {
          ...TRASH_CATALOG[autoscanIdx % TRASH_CATALOG.length],
          displayName: TRASH_CATALOG[autoscanIdx % TRASH_CATALOG.length].name,
          displayHint: TRASH_CATALOG[autoscanIdx % TRASH_CATALOG.length].hint,
        }
      : queue[queuePos % queue.length];

  const queuedItem: ConveyorItem =
    level === 3
      ? {
          ...TRASH_CATALOG[(autoscanIdx + 1) % TRASH_CATALOG.length],
          displayName:
            TRASH_CATALOG[(autoscanIdx + 1) % TRASH_CATALOG.length].name,
          displayHint:
            TRASH_CATALOG[(autoscanIdx + 1) % TRASH_CATALOG.length].hint,
        }
      : queue[(queuePos + 1) % queue.length];

  const minRequired = level === 8 ? 2 : 5;
  const continueDisabled =
    !doneLevels.has(level) && levelSortCount < minRequired;

  const liveBubbleText = useMemo(() => {
    if (level === 3) return autoscanBubble;
    if (level === 8) {
      const pred = ml.predict(activeItem);
      if (!pred.hasKnowledge) return "BELUM DILATIH (50%)";
      const lbl = pred.predictedBin === "organik" ? "ORGANIK" : "ANORGANIK";
      return `${pred.confidence}% ${lbl}`;
    }
    return null;
  }, [level, autoscanBubble, ml, activeItem, totalTrained]);

  const handleUserBinChoice = useCallback(
    (chosenBin: TrashCategory, fromDragRect?: DOMRect | null) => {
      if (isBusy || dialogueLines || dykText || milestoneCount !== null || modalOpen) return;
      if (![2, 4, 8].includes(level)) return;

      const fromRect =
        fromDragRect ??
        activePhotoImgRef.current?.getBoundingClientRect() ??
        null;

      setIsBusy(true);
      sfx.click();

      const itemSnapshot = activeItem;
      const nextCount = levelSortCount + 1;
      setLevelSortCount(nextCount);

      // Hide active card cleanly as the flying trash sprite takes over
      setPolaroidStyle(
        fromDragRect
          ? {
              transition: "none",
              transform: "translate3d(0, 0, 0) scale(0.9)",
              opacity: 0,
            }
          : {
              transition: "opacity 0.09s ease, transform 0.12s ease",
              transform: "translate3d(0, 0, 0) scale(0.9)",
              opacity: 0,
            }
      );

      launchTrashToBin(itemSnapshot, chosenBin, {
        fromRect,
        fromDrag: Boolean(fromDragRect),
        onImpact: () => {
          ml.train(itemSnapshot, chosenBin);
          onModelChange();
          setCounterPop(true);
          scheduleFx(() => setCounterPop(false), 260);
        },
        onComplete: () => {
          if (nextCount === 10 || nextCount === 15) {
            sfx.chime();
            setMilestoneCount(nextCount);
          } else if (level === 2 && nextCount === 3) {
            showDidYouKnow("dyk_train", DID_YOU_KNOW_CARDS.trainingData);
          } else if (level === 4 && nextCount === 4) {
            showDidYouKnow("dyk_gigo", DID_YOU_KNOW_CARDS.garbageInOut);
          }
        },
      });

      // Slide the next queued item from left conveyor into the viewfinder
      const advanceDelay = fromDragRect ? 170 : 250;
      scheduleFx(() => {
        setQueuePos((prev) => prev + 1);
        setPolaroidStyle({
          transition: "none",
          transform: "translate3d(-52px, 0, 0) scale(0.92)",
          opacity: 0,
        });

        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            setPolaroidStyle({
              transition:
                "transform 0.22s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.18s ease",
              transform: "translate3d(0, 0, 0) scale(1)",
              opacity: 1,
            });
            setIsBusy(false);
          });
        });
      }, advanceDelay);
    },
    [
      isBusy,
      dialogueLines,
      dykText,
      milestoneCount,
      modalOpen,
      level,
      ml,
      activeItem,
      onModelChange,
      levelSortCount,
      launchTrashToBin,
      scheduleFx,
      showDidYouKnow,
    ]
  );

  // Keyboard shortcuts for conveyor sorting & milestone Escape
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (milestoneCount !== null && e.key === "Escape") {
        e.preventDefault();
        sfx.click();
        setMilestoneCount(null);
        return;
      }
      if (modalOpen || dykText || dialogueLines || milestoneCount !== null) return;
      if ([2, 4, 8].includes(level) && substage === "conveyor") {
        if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
          e.preventDefault();
          handleUserBinChoice("anorganik");
        } else if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
          e.preventDefault();
          handleUserBinChoice("organik");
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [modalOpen, dykText, dialogueLines, milestoneCount, level, substage, handleUserBinChoice]);

  // Pointer drag-and-drop handlers (generous 32px margin around bins)
  const hitTestBin = (x: number, y: number): TrashCategory | null => {
    const pad = 32;
    const rAno = binAnoRef.current?.getBoundingClientRect();
    if (
      rAno &&
      x >= rAno.left - pad &&
      x <= rAno.right + pad &&
      y >= rAno.top - pad &&
      y <= rAno.bottom + pad
    ) {
      return "anorganik";
    }
    const rOrg = binOrgRef.current?.getBoundingClientRect();
    if (
      rOrg &&
      x >= rOrg.left - pad &&
      x <= rOrg.right + pad &&
      y >= rOrg.top - pad &&
      y <= rOrg.bottom + pad
    ) {
      return "organik";
    }
    return null;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isBusy || ![2, 4, 8].includes(level)) return;
    if (dialogueLines || dykText || milestoneCount !== null || modalOpen) return;
    if (e.button !== undefined && e.button !== 0) return;

    const stageEl = conveyorStageRef.current;
    const imgEl = activePhotoImgRef.current;
    if (!stageEl || !imgEl) return;

    const stageRect = stageEl.getBoundingClientRect();
    const imgRect = imgEl.getBoundingClientRect();
    const baseX = imgRect.left + imgRect.width / 2 - stageRect.left;
    const baseY = imgRect.top + imgRect.height / 2 - stageRect.top;
    const size = Math.min(Math.max(imgRect.width, 96), 132);

    dragStateRef.current = {
      active: true,
      pid: e.pointerId,
      sx: e.clientX,
      sy: e.clientY,
      baseX,
      baseY,
      size,
    };
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    setDragVisual({ x: baseX, y: baseY, rot: 0, size });
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = dragStateRef.current;
    if (!d.active || e.pointerId !== d.pid) return;
    const dx = e.clientX - d.sx;
    const dy = e.clientY - d.sy;
    const x = d.baseX + dx;
    const y = d.baseY + dy;
    const rot = Math.max(-18, Math.min(18, dx * 0.055));

    setDragVisual({ x, y, rot, size: d.size });

    const stageRect = conveyorStageRef.current?.getBoundingClientRect();
    const hitByPointer = hitTestBin(e.clientX, e.clientY);
    const hitBySprite = stageRect
      ? hitTestBin(stageRect.left + x, stageRect.top + y)
      : null;
    setHoverBin(hitByPointer ?? hitBySprite);
  };

  const handlePointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = dragStateRef.current;
    if (!d.active || e.pointerId !== d.pid) return;

    const dx = e.clientX - d.sx;
    const dy = e.clientY - d.sy;
    const stageRect = conveyorStageRef.current?.getBoundingClientRect();
    const hitByPointer = hitTestBin(e.clientX, e.clientY);
    const hitBySprite = stageRect
      ? hitTestBin(stageRect.left + d.baseX + dx, stageRect.top + d.baseY + dy)
      : null;
    const dropped = hitByPointer ?? hitBySprite;

    const draggedRect =
      dragSpriteRef.current?.getBoundingClientRect() ??
      activePhotoImgRef.current?.getBoundingClientRect() ??
      null;

    dragStateRef.current = {
      active: false,
      pid: null,
      sx: 0,
      sy: 0,
      baseX: 0,
      baseY: 0,
      size: 112,
    };
    setIsDragging(false);
    setDragVisual(null);
    setHoverBin(null);

    if (dropped) {
      handleUserBinChoice(dropped, draggedRect);
    }
  };

  const handleReset = () => {
    clearFxTimers();
    seenDialoguesRef.current.clear();
    seenDykRef.current.clear();
    setMilestoneCount(null);
    setBinCounts({ anorganik: 0, organik: 0 });
    setBurstKeys({ anorganik: 0, organik: 0 });
    setFlyingSprites([]);
    setOpenBin(null);
    setEatingBin(null);
    setHoverBin(null);
    onResetModel();
    // Re-trigger current level setup
    if (level === 2) {
      setQueuePos(0);
      setLevelSortCount(0);
      showMascotDialogue("l2_intro", MASCOT_DIALOGUES.level2Intro);
    } else if (level === 3) {
      setSubstage("conveyor");
      showMascotDialogue("l3_intro", MASCOT_DIALOGUES.level3Intro, () => {
        startAutoscanLoop();
      });
    } else if (level === 4) {
      setQueuePos(0);
      setLevelSortCount(0);
      showDidYouKnow("dyk_env", DID_YOU_KNOW_CARDS.environmentFact, () => {
        showMascotDialogue("l4_intro", MASCOT_DIALOGUES.level4Intro);
      });
    } else if (level === 6) {
      setSubstage("results");
      showMascotDialogue("l6_intro", MASCOT_DIALOGUES.level6Intro);
    } else if (level === 8) {
      setQueuePos(0);
      setLevelSortCount(0);
      showMascotDialogue("l8_intro", MASCOT_DIALOGUES.level8Intro);
    }
  };

  const stageCaption =
    level === 2
      ? "Tahap 2: Latih A.I. Memilah Sampah"
      : level === 3
      ? "Tahap 3: Rubo A.I. Memilah Sendiri"
      : level === 4
      ? "Tahap 4: Perbanyak Variasi Data Latih"
      : level === 6
      ? "Tahap 6: Bagaimana A.I. Mengenali Ciri?"
      : "Tahap 8: Uji Mandiri Bersama Rubo A.I.";

  const stageQuestion =
    level === 2
      ? "Masuk tong mana sampah ini?"
      : level === 3
      ? "Rubo A.I. sedang menganalisis sampah..."
      : level === 4
      ? "Termasuk sampah Organik atau Anorganik?"
      : "Uji dan bandingkan pilihanmu dengan tebakan A.I.";

  const withInspector = level === 6;
  const report = ml.evaluateAll();
  const orgItems = report.items.filter(
    (x) => x.pred.predictedBin === "organik"
  );
  const anoItems = report.items.filter(
    (x) => x.pred.predictedBin === "anorganik"
  );
  const visibleList = resultsFilter === "organik" ? orgItems : anoItems;
  const activeInspectId = visibleList.some(
    (v) => v.item.id === selectedInspectId
  )
    ? selectedInspectId
    : visibleList[0]?.item.id ?? report.items[0].item.id;
  const inspectedFound =
    report.items.find((x) => x.item.id === activeInspectId) || report.items[0];

  return (
    <section className="screen-view is-active" id="screenStage">
      <div className="game-stage" id="gameStage">
        {/* Top-Right Counter Pill & Reset Trash Button */}
        <div className="stage-hud-top">
          <div className="stage-level-caption">{stageCaption}</div>
          <div className="stage-counter-group">
            <div
              className={`data-count-pill ${counterPop ? "is-pop" : ""}`}
              title="Jumlah sampel data latih yang dipelajari AI"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.3"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="4" y="3" width="16" height="18" rx="3" />
                <line x1="8" y1="8" x2="16" y2="8" />
                <line x1="8" y1="12" x2="16" y2="12" />
              </svg>
              <span className="mono">{totalTrained}</span>
            </div>
            <button
              className="round-reset-btn"
              type="button"
              title="Hapus data latih AI dan mulai ulang"
              onClick={handleReset}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polyline points="3 6 5 6 21 6" />
                <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                <path d="M10 11v6" />
                <path d="M14 11v6" />
                <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
              </svg>
            </button>
          </div>
        </div>

        {/* SUB-STAGE A: CONVEYOR TRAINING & AI LIVE SCANNING */}
        {substage === "conveyor" && (
          <div ref={conveyorStageRef} className="substage-conveyor">
            <h2 className="stage-question">{stageQuestion}</h2>

            {/* Flying Trash Sprites Layer (z-index 22: above bin lid/throat, behind front bin body!) */}
            {flyingSprites.map((sprite) => (
              <FlyingTrashSprite
                key={sprite.id}
                sprite={sprite}
                onFinish={handleSpriteFinish}
              />
            ))}

            {/* Active Dragged Trash Sprite (z-index 60: floats freely above bins while dragging!) */}
            {isDragging && dragVisual && (
              <img
                ref={dragSpriteRef}
                src={activeItem.image}
                alt={activeItem.displayName}
                className="dragged-trash-sprite"
                style={{
                  width: `${dragVisual.size}px`,
                  height: `${dragVisual.size}px`,
                  marginLeft: `${-dragVisual.size / 2}px`,
                  marginTop: `${-dragVisual.size / 2}px`,
                  transform: `translate3d(${dragVisual.x}px, ${dragVisual.y}px, 0) scale(1.12) rotate(${dragVisual.rot}deg)`,
                }}
                draggable={false}
              />
            )}

            <div className="conveyor-row">
              <div className="polaroid-card is-queued" aria-hidden="true">
                <div className="polaroid-photo">
                  <img src={queuedItem.image} alt="" />
                </div>
                <div className="polaroid-caption">
                  {queuedItem.displayName}
                </div>
              </div>

              <div className="viewfinder-wrap">
                <span className="vf-corner vf-tl" />
                <span className="vf-corner vf-tr" />
                <span className="vf-corner vf-bl" />
                <span className="vf-corner vf-br" />
                {scanLaserVisible && <div className="scan-laser" />}

                <div
                  ref={polaroidRef}
                  className={`polaroid-card is-active ${
                    isDragging ? "is-dragging" : ""
                  }`}
                  style={polaroidStyle}
                  onPointerDown={handlePointerDown}
                  onPointerMove={handlePointerMove}
                  onPointerUp={handlePointerEnd}
                  onPointerCancel={handlePointerEnd}
                >
                  <div className="polaroid-photo">
                    <img
                      ref={activePhotoImgRef}
                      src={activeItem.image}
                      alt={activeItem.displayName}
                      draggable={false}
                    />
                  </div>
                  <div className="polaroid-caption">
                    <span className="item-title">{activeItem.displayName}</span>
                    <span className="item-hint">{activeItem.displayHint}</span>
                  </div>
                </div>
              </div>

              <div
                className={`ai-character-spot ${
                  isNodding ? "is-nodding" : ""
                }`}
              >
                {liveBubbleText && (
                  <div className="ai-thought-bubble mono">{liveBubbleText}</div>
                )}
                <img
                  src="/assets/mascot-rubo.png"
                  alt="Rubo A.I."
                  className="ai-character-img"
                  draggable={false}
                />
                <span className="ai-nameplate mono">Rubo A.I.</span>
              </div>
            </div>

            {level === 3 && (
              <div className="autoscan-banner">
                <span className="autoscan-status">{autoscanStatus}</span>
                <div className="conf-bar-track">
                  <div
                    className="conf-bar-fill"
                    style={{ width: `${autoscanConf}%` }}
                  />
                </div>
              </div>
            )}

            <div className="stage-bottom-controls">
              <div className="bins-station-pair">
                <InteractiveBin
                  ref={binAnoRef}
                  mouthRef={binAnoMouthRef}
                  category="anorganik"
                  title="Anorganik"
                  subtitle="Plastik & Kaleng"
                  count={binCounts.anorganik}
                  isOpen={openBin === "anorganik"}
                  isOver={hoverBin === "anorganik"}
                  isEating={eatingBin === "anorganik"}
                  burstKey={burstKeys.anorganik}
                  interactive={level !== 3}
                  onSelect={() => handleUserBinChoice("anorganik")}
                />

                <InteractiveBin
                  ref={binOrgRef}
                  mouthRef={binOrgMouthRef}
                  category="organik"
                  title="Organik"
                  subtitle="Sisa Buah & Daun"
                  count={binCounts.organik}
                  isOpen={openBin === "organik"}
                  isOver={hoverBin === "organik"}
                  isEating={eatingBin === "organik"}
                  burstKey={burstKeys.organik}
                  interactive={level !== 3}
                  onSelect={() => handleUserBinChoice("organik")}
                />
              </div>

              {level !== 3 ? (
                <button
                  className="btn-game btn-continue"
                  type="button"
                  disabled={continueDisabled}
                  onClick={() => {
                    onCompleteLevel(level);
                    if (level === 8) {
                      onOpenFinishModal();
                    } else {
                      sfx.chime();
                      onNavigateLevel(level + 1);
                    }
                  }}
                >
                  Lanjut
                </button>
              ) : (
                <button
                  className="btn-game btn-secondary btn-continue"
                  type="button"
                  disabled={!doneLevels.has(level) && !autoscanDone}
                  onClick={() => {
                    sfx.click();
                    openResultsSubstage(false);
                  }}
                >
                  Lihat Hasil
                </button>
              )}
            </div>
          </div>
        )}

        {/* SUB-STAGE B: AI RESULTS & FEATURE INSPECTOR */}
        {substage === "results" && (
          <div className="substage-results">
            <div className="results-header">
              <h2 className="results-heading">
                {withInspector
                  ? "Klik Sampah untuk Mengintip Pikiran A.I."
                  : "Hasil Pemilahan Rubo A.I."}
              </h2>
              <div className="results-filter-tabs">
                <button
                  className={`filter-tab is-organik ${
                    resultsFilter === "organik" ? "is-active" : ""
                  }`}
                  type="button"
                  onClick={() => {
                    sfx.click();
                    setResultsFilter("organik");
                  }}
                >
                  <img src="/assets/bin-organik.png" alt="" />
                  <span>
                    Dipilah ke Organik (
                    <span className="mono">{orgItems.length}</span>)
                  </span>
                </button>
                <button
                  className={`filter-tab is-anorganik ${
                    resultsFilter === "anorganik" ? "is-active" : ""
                  }`}
                  type="button"
                  onClick={() => {
                    sfx.click();
                    setResultsFilter("anorganik");
                  }}
                >
                  <img src="/assets/bin-anorganik.png" alt="" />
                  <span>
                    Dipilah ke Anorganik (
                    <span className="mono">{anoItems.length}</span>)
                  </span>
                </button>
              </div>
            </div>

            <div className="results-body">
              <div className="results-cards-grid">
                {visibleList.length === 0 ? (
                  <div className="empty-bucket-msg">
                    Rubo A.I. belum memasukkan satu pun sampah ke kategori ini.
                  </div>
                ) : (
                  visibleList.map(({ item, pred, isRight }) => {
                    const trueName =
                      item.category === "organik" ? "Organik" : "Anorganik";
                    const tagLabel = isRight
                      ? `Keyakinan ${pred.confidence}%`
                      : `Salah • Seharusnya ${trueName}`;
                    return (
                      <button
                        key={item.id}
                        className={`result-item-card ${
                          !isRight ? "is-mistake" : ""
                        } ${
                          withInspector && item.id === activeInspectId
                            ? "is-selected"
                            : ""
                        }`}
                        type="button"
                        onClick={() => {
                          sfx.click();
                          setSelectedInspectId(item.id);
                          setHasInspected(true);
                        }}
                      >
                        <img src={item.image} alt={item.name} />
                        <span className="result-item-title">{item.name}</span>
                        <span className="result-item-tag mono">
                          {tagLabel}
                        </span>
                      </button>
                    );
                  })
                )}
              </div>

              {withInspector && inspectedFound && (
                <aside className="brain-inspector">
                  <h3 className="inspector-title">Isi Pikiran Rubo A.I.</h3>
                  <p className="inspector-sub">
                    Analisis ciri pada "{inspectedFound.item.name}":
                  </p>
                  <div className="inspector-detail">
                    {(() => {
                      const pctOrg = Math.round(
                        inspectedFound.pred.probOrganik * 100
                      );
                      const pctAno = 100 - pctOrg;
                      const decision =
                        inspectedFound.pred.predictedBin === "organik"
                          ? "Organik"
                          : "Anorganik";

                      return (
                        <>
                          <div className="insp-meter-row">
                            <div className="insp-meter-head">
                              <span>Pola Organik</span>
                              <span className="mono">{pctOrg}%</span>
                            </div>
                            <div className="conf-bar-track">
                              <div
                                className="conf-bar-fill"
                                style={{
                                  width: `${pctOrg}%`,
                                  backgroundColor: "var(--organik)",
                                }}
                              />
                            </div>
                          </div>

                          <div className="insp-meter-row">
                            <div className="insp-meter-head">
                              <span>Pola Anorganik</span>
                              <span className="mono">{pctAno}%</span>
                            </div>
                            <div className="conf-bar-track">
                              <div
                                className="conf-bar-fill"
                                style={{
                                  width: `${pctAno}%`,
                                  backgroundColor: "var(--anorganik)",
                                }}
                              />
                            </div>
                          </div>

                          <div className="insp-meter-row">
                            <span className="insp-meter-head">
                              Ciri Objek yang Dibaca A.I.:
                            </span>
                            <div className="insp-Trait-list">
                              {inspectedFound.item.traits.map((t) => (
                                <span key={t} className="insp-trait-pill">
                                  {t}
                                </span>
                              ))}
                            </div>
                          </div>

                          <p className="inspector-sub">
                            Keputusan A.I.:{" "}
                            <strong>
                              {decision} ({inspectedFound.pred.confidence}%)
                            </strong>{" "}
                            berdasarkan {totalTrained} contoh data latih yang
                            telah dipelajari.
                          </p>
                        </>
                      );
                    })()}
                  </div>
                </aside>
              )}
            </div>

            <div className="results-footer">
              <button
                className="btn-game btn-secondary"
                type="button"
                onClick={() => {
                  sfx.click();
                  onNavigateLevel(level === 6 ? 4 : 2);
                }}
              >
                Latih Lagi
              </button>
              <div
                className={`accuracy-summary-pill mono ${
                  report.accuracy < 80 || totalTrained === 0 ? "is-low" : ""
                }`}
              >
                {totalTrained === 0
                  ? "Belum Ada Data Latih (Tebakan Acak)"
                  : `Ketepatan A.I.: ${report.accuracy}%`}
              </div>
              <button
                className="btn-game btn-primary"
                type="button"
                disabled={
                  (level === 3 && !doneLevels.has(3) && !autoscanDone) ||
                  (level === 6 && !doneLevels.has(6) && !hasInspected)
                }
                onClick={() => {
                  onCompleteLevel(level);
                  sfx.chime();
                  onNavigateLevel(level + 1);
                }}
              >
                Lanjut
              </button>
            </div>
          </div>
        )}

        {/* OVERLAY 1: MASCOT TYPEWRITER DIALOGUE */}
        <MascotDialogueOverlay
          lines={dialogueLines}
          onComplete={() => {
            setDialogueLines(null);
            const cb = dlgCallbackRef.current;
            dlgCallbackRef.current = null;
            cb?.();
          }}
        />

        {/* OVERLAY 2: "TAHUKAH KAMU?" MODAL */}
        <DidYouKnowOverlay
          text={dykText}
          onComplete={() => {
            setDykText(null);
            const cb = dykCallbackRef.current;
            dykCallbackRef.current = null;
            cb?.();
          }}
        />

        {/* OVERLAY 3: TRAINING MILESTONE MODAL (10 & 15 DATA LATIH) */}
        {milestoneCount !== null && (
          <div
            className="modal-backdrop"
            onClick={(e) => {
              if (e.target === e.currentTarget) {
                sfx.click();
                setMilestoneCount(null);
              }
            }}
          >
            <div
              className="modal-dialog milestone-dialog"
              role="dialog"
              aria-modal="true"
              aria-labelledby="milestoneModalTitle"
            >
              <div className="modal-top">
                <span className="milestone-pill mono">
                  {milestoneCount} DATA LATIH DI TAHAP INI
                </span>
                <button
                  className="modal-close-x"
                  type="button"
                  aria-label="Tutup"
                  onClick={() => {
                    sfx.click();
                    setMilestoneCount(null);
                  }}
                >
                  <IconClose size={18} strokeWidth={2.5} />
                </button>
              </div>

              <div className="milestone-hero-row">
                <img
                  src="/assets/mascot-rubo.png"
                  alt="Rubo A.I."
                  className="milestone-mascot"
                  draggable={false}
                />
                <div>
                  <h2 className="modal-heading" id="milestoneModalTitle">
                    {milestoneCount >= 15
                      ? "Luar Biasa! Sudah 15 Data Latih"
                      : "Mantap! Sudah 10 Data Latih"}
                  </h2>
                  <p className="modal-help">
                    {milestoneCount >= 15
                      ? "Model Rubo A.I. sudah memiliki banyak contoh berharga! Kamu bisa langsung lanjut ke tahap berikutnya, atau tambah data lagi supaya semakin akurat."
                      : "Rubo A.I. sudah siap untuk lanjut ke tahap berikutnya. Kamu boleh langsung lanjut sekarang, atau tambahkan lagi data latih supaya tebakan model makin bagus dan seimbang!"}
                  </p>
                </div>
              </div>

              <div className="finish-stats-row mono">
                <div className="finish-stat">
                  <span className="finish-stat-val">{totalTrained}</span>
                  <span className="finish-stat-lbl">Total Data Latih</span>
                </div>
                <div className="finish-stat">
                  <span className="finish-stat-val">{report.accuracy}%</span>
                  <span className="finish-stat-lbl">Ketepatan A.I.</span>
                </div>
                <div className="finish-stat">
                  <span className="finish-stat-val">{report.avgConfidence}%</span>
                  <span className="finish-stat-lbl">Keyakinan A.I.</span>
                </div>
              </div>

              <div className="modal-footer">
                <button
                  className="btn-game btn-secondary"
                  type="button"
                  onClick={() => {
                    sfx.click();
                    setMilestoneCount(null);
                  }}
                >
                  Tambah Data Lagi
                </button>
                <button
                  className="btn-game btn-primary finish-chapters-btn"
                  type="button"
                  onClick={() => {
                    setMilestoneCount(null);
                    onCompleteLevel(level);
                    if (level === 8) {
                      onOpenFinishModal();
                    } else {
                      sfx.chime();
                      onNavigateLevel(level + 1);
                    }
                  }}
                >
                  <span>
                    {level === 8 ? "Selesaikan Chapter 1" : "Lanjut Tahap Berikutnya"}
                  </span>
                  <IconArrowRight size={16} strokeWidth={2.4} />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
