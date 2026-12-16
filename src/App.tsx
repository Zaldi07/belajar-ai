import { useCallback, useEffect, useRef, useState } from "react";
import { ChaptersPage } from "./components/ChaptersPage";
import { DiamondLevelView } from "./components/DiamondLevelView";
import { FinishModal } from "./components/FinishModal";
import { GameStage } from "./components/GameStage";
import { LandingPage } from "./components/LandingPage";
import { TopBar } from "./components/TopBar";
import { YoutubeModal } from "./components/YoutubeModal";
import type { DiamondLevel } from "./data/learningData";
import { TrashMLModel } from "./utils/mlModel";
import { sfx } from "./utils/soundFx";
import {
  clearYoutubeMap,
  getYoutubeMap,
  saveYoutubeMap,
  type YoutubeMap,
} from "./utils/youtube";

export function App() {
  const mlRef = useRef<TrashMLModel>(new TrashMLModel());
  const [view, setView] = useState<"landing" | "chapters" | "app">("landing");
  const [level, setLevel] = useState<number>(1);
  const [doneLevels, setDoneLevels] = useState<Set<number>>(() => new Set());
  const [totalTrained, setTotalTrained] = useState<number>(0);
  const [soundOn, setSoundOn] = useState<boolean>(true);
  const [youtubeMap, setYoutubeMap] = useState<YoutubeMap>(() =>
    getYoutubeMap()
  );
  const [ytModalOpen, setYtModalOpen] = useState<boolean>(false);
  const [finishModalOpen, setFinishModalOpen] = useState<boolean>(false);

  const isDiamondLevel = (lvl: number): lvl is DiamondLevel =>
    lvl === 1 || lvl === 5 || lvl === 7;

  const completeLevel = useCallback((lvl: number) => {
    setDoneLevels((prev) => {
      if (prev.has(lvl)) return prev;
      const next = new Set(prev);
      next.add(lvl);
      return next;
    });
  }, []);

  const handleOpenFinishModal = useCallback(() => {
    sfx.chime();
    setFinishModalOpen(true);
  }, []);

  const handleResetModel = useCallback(() => {
    mlRef.current.reset();
    setTotalTrained(0);
    sfx.click();
  }, []);

  const handleReplayFromStart = useCallback(() => {
    setFinishModalOpen(false);
    mlRef.current.reset();
    setTotalTrained(0);
    setDoneLevels(new Set());
    sfx.click();
    setLevel(1);
  }, []);

  const handleToggleSound = useCallback(() => {
    setSoundOn((prev) => {
      const next = !prev;
      sfx.setEnabled(next);
      if (next) sfx.click();
      return next;
    });
  }, []);

  useEffect(() => {
    sfx.startBgm();
    const unlockBgm = () => {
      sfx.startBgm();
    };
    window.addEventListener("pointerdown", unlockBgm, { once: true });
    window.addEventListener("keydown", unlockBgm, { once: true });
    return () => {
      window.removeEventListener("pointerdown", unlockBgm);
      window.removeEventListener("keydown", unlockBgm);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((ytModalOpen || finishModalOpen) && e.key === "Escape") {
        setYtModalOpen(false);
        setFinishModalOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [ytModalOpen, finishModalOpen]);

  const report = mlRef.current.evaluateAll();

  if (view === "landing") {
    return (
      <LandingPage
        currentLevel={level}
        doneLevels={doneLevels}
        soundOn={soundOn}
        onToggleSound={handleToggleSound}
        onOpenChapters={() => {
          setView("chapters");
          window.scrollTo({ top: 0 });
        }}
        onStartLearning={() => {
          setView("app");
          window.scrollTo({ top: 0 });
        }}
      />
    );
  }

  if (view === "chapters") {
    return (
      <ChaptersPage
        currentLevel={level}
        doneLevels={doneLevels}
        soundOn={soundOn}
        onToggleSound={handleToggleSound}
        onGoHome={() => {
          setView("landing");
          window.scrollTo({ top: 0 });
        }}
        onStartChapter1={() => {
          setView("app");
          window.scrollTo({ top: 0 });
        }}
      />
    );
  }

  return (
    <>
      <TopBar
        currentLevel={level}
        doneLevels={doneLevels}
        soundOn={soundOn}
        onGoHome={() => {
          sfx.click();
          setView("landing");
          window.scrollTo({ top: 0 });
        }}
        onSelectLevel={(target) => {
          const isUnlocked =
            target === 1 ||
            doneLevels.has(target) ||
            doneLevels.has(target - 1);
          if (!isUnlocked) return;
          sfx.click();
          setLevel(target);
        }}
        onFinishClick={handleOpenFinishModal}
        onOpenYtModal={() => setYtModalOpen(true)}
        onToggleSound={handleToggleSound}
      />

      <main className="app-canvas">
        {isDiamondLevel(level) ? (
          <DiamondLevelView
            level={level}
            isDone={doneLevels.has(level)}
            youtubeMap={youtubeMap}
            onNext={() => {
              completeLevel(level);
              sfx.chime();
              setLevel(Math.min(8, level + 1));
            }}
          />
        ) : (
          <GameStage
            level={level}
            ml={mlRef.current}
            totalTrained={totalTrained}
            doneLevels={doneLevels}
            modalOpen={ytModalOpen || finishModalOpen}
            onModelChange={() => setTotalTrained(mlRef.current.totalTrained)}
            onResetModel={handleResetModel}
            onCompleteLevel={completeLevel}
            onNavigateLevel={(nextLevel) => setLevel(nextLevel)}
            onOpenFinishModal={handleOpenFinishModal}
          />
        )}
      </main>

      <YoutubeModal
        open={ytModalOpen}
        initialMap={youtubeMap}
        onClose={() => setYtModalOpen(false)}
        onSave={(nextMap) => {
          saveYoutubeMap(nextMap);
          setYoutubeMap(nextMap);
          setYtModalOpen(false);
          sfx.chime();
        }}
        onReset={() => {
          clearYoutubeMap();
          setYoutubeMap(getYoutubeMap());
          setYtModalOpen(false);
        }}
      />

      <FinishModal
        open={finishModalOpen}
        totalTrained={totalTrained}
        accuracy={report.accuracy}
        avgConfidence={report.avgConfidence}
        onClose={() => setFinishModalOpen(false)}
        onReplay={handleReplayFromStart}
        onGoToChapters={() => {
          sfx.click();
          setFinishModalOpen(false);
          setView("chapters");
          window.scrollTo({ top: 0 });
        }}
      />
    </>
  );
}

export default App;
