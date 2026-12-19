/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Play,
  RotateCcw,
  Users,
  HelpCircle,
  BookOpen,
  Volume2,
  VolumeX,
  Maximize2,
  Minimize2,
} from 'lucide-react';
import {
  DEFAULT_STUDENTS,
  STUDENT_LIST_STORAGE_KEY,
  parseStudentInput,
} from './data/characters';
import { AFRICA_QUIZ_BANK, type QuizQuestion } from './data/questions';
import { shuffleFair } from './utils/random';
import {
  buildRacerProfiles,
  createFairRacePlan,
  type RacePlan,
  type RacerProfile,
} from './utils/raceEngine';
import {
  loadSoundPreference,
  playClickSound,
  playFinishSound,
  playStartFanfare,
  saveSoundPreference,
  startRaceSoundLoop,
} from './utils/sound';
import { RaceTrack, type RaceStatus } from './components/RaceTrack';
import { StudentListModal } from './components/StudentListModal';
import { QuizModal } from './components/QuizModal';
import { ResultBanner } from './components/ResultBanner';

const SAFARI_BADGE_IMG = '/src/assets/images/safari_animals_badge_1797648391882.jpg';
const AFRICA_MAP_IMG = '/src/assets/images/quiz_map_illustration_1797648394739.jpg';

function loadInitialStudents(): string[] {
  try {
    const saved = window.localStorage.getItem(STUDENT_LIST_STORAGE_KEY);
    if (!saved) return DEFAULT_STUDENTS;
    const parsed = JSON.parse(saved);
    if (Array.isArray(parsed) && parsed.length >= 2) {
      const cleaned = parseStudentInput(parsed.map(String).join('\n'));
      if (cleaned.length >= 2) return cleaned;
    }
  } catch {
    // Bỏ qua lỗi đọc localStorage ở chế độ riêng tư
  }
  return DEFAULT_STUDENTS;
}

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mql = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mql.matches);
    const handler = (e: MediaQueryListEvent) => setReduced(e.matches);
    mql.addEventListener('change', handler);
    return () => mql.removeEventListener('change', handler);
  }, []);

  return reduced;
}

export default function App() {
  const [students, setStudents] = useState<string[]>(loadInitialStudents);
  const [racers, setRacers] = useState<RacerProfile[]>(() =>
    buildRacerProfiles(loadInitialStudents())
  );
  const [raceStatus, setRaceStatus] = useState<RaceStatus>('IDLE');
  const [racePlan, setRacePlan] = useState<RacePlan | null>(null);
  const [liveLeader, setLiveLeader] = useState('');
  const [liveTrailer, setLiveTrailer] = useState('');

  const [isStudentModalOpen, setIsStudentModalOpen] = useState(false);
  const [isQuizModalOpen, setIsQuizModalOpen] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(loadSoundPreference);
  const [isStageFullscreen, setIsStageFullscreen] = useState(false);

  const raceProgressRef = useRef(0);
  const stopSoundLoopRef = useRef<(() => void) | null>(null);

  const stopRaceAudio = useCallback(() => {
    if (stopSoundLoopRef.current) {
      stopSoundLoopRef.current();
      stopSoundLoopRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => stopRaceAudio();
  }, [stopRaceAudio]);

  // Nếu đang đua mà giáo viên bấm tắt âm thanh thì dừng nhạc nền ngay
  useEffect(() => {
    if (!soundEnabled) {
      stopRaceAudio();
    } else if (raceStatus === 'RACING' && !stopSoundLoopRef.current) {
      stopSoundLoopRef.current = startRaceSoundLoop(true, () => raceProgressRef.current);
    }
  }, [soundEnabled, raceStatus, stopRaceAudio]);

  // Phím Esc thoát chế độ toàn màn hình 16:9 khi không mở hộp thoại
  useEffect(() => {
    if (!isStageFullscreen || isQuizModalOpen || isStudentModalOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsStageFullscreen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isStageFullscreen, isQuizModalOpen, isStudentModalOpen]);

  // Bộ câu hỏi đã xáo trộn giúp tránh lặp lại câu hỏi liên tiếp
  const [questionDeck, setQuestionDeck] = useState<QuizQuestion[]>(() =>
    shuffleFair(AFRICA_QUIZ_BANK)
  );
  const [deckIndex, setDeckIndex] = useState(0);
  const [quizForStudent, setQuizForStudent] = useState<RacerProfile | null>(null);

  const reducedMotion = usePrefersReducedMotion();

  const lastPlaceRacer = useMemo(() => {
    if (raceStatus !== 'FINISHED' || !racePlan) return null;
    return racers.find((r) => r.id === racePlan.lastPlaceId) ?? null;
  }, [raceStatus, racePlan, racers]);

  const firstPlaceRacer = useMemo(() => {
    if (raceStatus !== 'FINISHED' || !racePlan) return null;
    return racers.find((r) => r.id === racePlan.firstPlaceId) ?? null;
  }, [raceStatus, racePlan, racers]);

  const currentQuestion = questionDeck[deckIndex] ?? AFRICA_QUIZ_BANK[0];

  const handleToggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      saveSoundPreference(next);
      if (next) {
        playClickSound(true);
      }
      return next;
    });
  }, []);

  const handleSaveStudents = useCallback(
    (nextStudents: string[]) => {
      stopRaceAudio();
      playClickSound(soundEnabled);
      setStudents(nextStudents);
      setRacers(buildRacerProfiles(nextStudents));
      setRaceStatus('IDLE');
      setRacePlan(null);
      setLiveLeader('');
      setLiveTrailer('');
      setQuizForStudent(null);
      raceProgressRef.current = 0;
      try {
        window.localStorage.setItem(STUDENT_LIST_STORAGE_KEY, JSON.stringify(nextStudents));
      } catch {
        // Không chặn thao tác nếu localStorage bị khóa
      }
    },
    [soundEnabled, stopRaceAudio]
  );

  const handleStartRace = useCallback(() => {
    if (students.length < 2) {
      setIsStudentModalOpen(true);
      return;
    }
    stopRaceAudio();
    const freshRacers = buildRacerProfiles(students);
    const plan = createFairRacePlan(freshRacers, reducedMotion);
    raceProgressRef.current = 0;
    setRacers(freshRacers);
    setRacePlan(plan);
    setLiveLeader('');
    setLiveTrailer('');
    setQuizForStudent(null);
    setIsQuizModalOpen(false);
    setRaceStatus('RACING');
    playStartFanfare(soundEnabled);
    stopSoundLoopRef.current = startRaceSoundLoop(soundEnabled, () => raceProgressRef.current);
  }, [students, reducedMotion, soundEnabled, stopRaceAudio]);

  const handlePlayAgain = useCallback(() => {
    stopRaceAudio();
    playClickSound(soundEnabled);
    raceProgressRef.current = 0;
    setIsQuizModalOpen(false);
    setQuizForStudent(null);
    setRaceStatus('IDLE');
    setRacePlan(null);
    setLiveLeader('');
    setLiveTrailer('');
    setRacers(buildRacerProfiles(students));
  }, [students, soundEnabled, stopRaceAudio]);

  const handleRaceFinished = useCallback(
    (finishedPlan: RacePlan) => {
      stopRaceAudio();
      raceProgressRef.current = 1;
      setRacePlan(finishedPlan);
      setRaceStatus('FINISHED');
      playFinishSound(soundEnabled);
    },
    [soundEnabled, stopRaceAudio]
  );

  const handleProgressTick = useCallback((ratio: number) => {
    raceProgressRef.current = ratio;
  }, []);

  const handleLiveOrderChange = useCallback((leadingName: string, trailingName: string) => {
    setLiveLeader(leadingName);
    setLiveTrailer(trailingName);
  }, []);

  const advanceQuestion = useCallback(() => {
    setDeckIndex((prev) => {
      if (prev + 1 < questionDeck.length) {
        return prev + 1;
      }
      setQuestionDeck(shuffleFair(AFRICA_QUIZ_BANK));
      return 0;
    });
  }, [questionDeck.length]);

  const [hasOpenedQuiz, setHasOpenedQuiz] = useState(false);

  const handleOpenQuestion = useCallback(
    (attachLastPlace: boolean) => {
      playClickSound(soundEnabled);
      if (attachLastPlace && lastPlaceRacer) {
        setQuizForStudent(lastPlaceRacer);
      } else {
        setQuizForStudent(null);
      }
      if (hasOpenedQuiz) {
        advanceQuestion();
      } else {
        setHasOpenedQuiz(true);
      }
      setIsQuizModalOpen(true);
    },
    [lastPlaceRacer, advanceQuestion, hasOpenedQuiz, soundEnabled]
  );

  return (
    <div className="flex min-h-screen flex-col text-bark-900">
      {/* Thanh điều hướng 3 vùng gọn gàng */}
      <header className="sticky top-0 z-30 border-b border-sand-300/80 bg-sand-50/92 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-4 py-3 sm:px-6">
          {/* Vùng 1: Tên ứng dụng */}
          <a
            href="#duong-dua"
            className="font-display text-xl font-extrabold tracking-tight text-baobab-900 whitespace-nowrap shrink-0 sm:text-2xl"
          >
            Đường Đua Xê-ren-gê-ti
          </a>

          {/* Vùng 2: Liên kết điều hướng */}
          <nav
            aria-label="Điều hướng chính"
            className="hidden items-center gap-6 text-sm font-semibold text-bark-700 md:flex"
          >
            <a
              href="#duong-dua"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-baobab-900 hover:underline hover:underline-offset-4"
            >
              Đường đua
            </a>
            <a
              href="#diem-nho"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-baobab-900 hover:underline hover:underline-offset-4"
            >
              Điểm nhớ Bài 9
            </a>
            <button
              type="button"
              onClick={() => handleOpenQuestion(false)}
              className="whitespace-nowrap shrink-0 transition-colors hover:text-baobab-900 hover:underline hover:underline-offset-4"
            >
              Câu hỏi nhanh
            </button>
            <button
              type="button"
              onClick={() => setIsStudentModalOpen(true)}
              className="whitespace-nowrap shrink-0 transition-colors hover:text-baobab-900 hover:underline hover:underline-offset-4 tabular-nums"
            >
              Danh sách ({students.length})
            </button>
          </nav>

          {/* Vùng 3: 1 nút hành động chính */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              disabled={raceStatus === 'RACING'}
              onClick={handleStartRace}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-sunset-600 px-4 py-2 text-sm font-bold text-white shadow-sm transition-colors hover:bg-sunset-700 disabled:cursor-not-allowed disabled:opacity-60 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sunset-600"
            >
              <Play className="h-4 w-4 fill-current" aria-hidden="true" />
              <span>{raceStatus === 'RACING' ? 'Đang đua...' : 'Bắt đầu'}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 space-y-8 px-4 py-5 sm:px-6 sm:py-7">
        {/* Khu vực tiêu đề bài học & đường đua chính */}
        <section id="duong-dua" className="space-y-4">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div className="flex items-center gap-4">
              <div className="h-16 w-16 shrink-0 overflow-hidden rounded-full border border-sand-300 bg-sand-50 shadow-sm sm:h-20 sm:w-20">
                <img
                  src={SAFARI_BADGE_IMG}
                  alt="Biểu tượng sư tử, hươu cao cổ, voi con và ngựa vằn châu Phi"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
              <div>
                <p className="text-xs font-semibold text-baobab-700 sm:text-sm">
                  Lịch sử và Địa lí 7
                  <span aria-hidden="true"> · </span>
                  Bài 9: Vị trí địa lí, đặc điểm tự nhiên châu Phi
                </p>
                <h1 className="font-display text-2xl font-extrabold leading-tight text-bark-900 text-balance sm:text-4xl">
                  Cuộc đua về Trạm bảo tồn Xê-ren-gê-ti
                </h1>
              </div>
            </div>

            {/* Thanh điều khiển chính dành cho giáo viên */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                disabled={raceStatus === 'RACING'}
                onClick={() => {
                  playClickSound(soundEnabled);
                  setIsStudentModalOpen(true);
                }}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-sand-300 bg-sand-50 px-3.5 py-2 text-sm font-semibold text-bark-900 transition-colors hover:bg-sand-200 disabled:cursor-not-allowed disabled:opacity-60 whitespace-nowrap"
              >
                <Users className="h-4 w-4 text-baobab-700" aria-hidden="true" />
                <span className="tabular-nums">Danh sách ({students.length})</span>
              </button>

              <button
                type="button"
                onClick={() => handleOpenQuestion(Boolean(lastPlaceRacer))}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-sand-300 bg-sand-50 px-3.5 py-2 text-sm font-semibold text-bark-900 transition-colors hover:bg-sand-200 whitespace-nowrap"
              >
                <HelpCircle className="h-4 w-4 text-sunset-600" aria-hidden="true" />
                <span>Mở câu hỏi</span>
              </button>

              <button
                type="button"
                onClick={handlePlayAgain}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-sand-300 bg-sand-50 px-3.5 py-2 text-sm font-semibold text-bark-900 transition-colors hover:bg-sand-200 whitespace-nowrap"
              >
                <RotateCcw className="h-4 w-4 text-bark-700" aria-hidden="true" />
                <span>Chơi lại</span>
              </button>

              <button
                type="button"
                onClick={handleToggleSound}
                aria-pressed={soundEnabled}
                aria-label={soundEnabled ? 'Tắt âm thanh' : 'Bật âm thanh'}
                className={`inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border px-3.5 py-2 text-sm font-semibold transition-colors whitespace-nowrap ${
                  soundEnabled
                    ? 'border-baobab-600/40 bg-baobab-100 text-baobab-900 hover:bg-baobab-100/80'
                    : 'border-sand-300 bg-sand-50 text-bark-500 hover:bg-sand-200'
                }`}
              >
                {soundEnabled ? (
                  <Volume2 className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <VolumeX className="h-4 w-4" aria-hidden="true" />
                )}
                <span className="hidden sm:inline">{soundEnabled ? 'Âm thanh' : 'Tắt tiếng'}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  playClickSound(soundEnabled);
                  setIsStageFullscreen(true);
                }}
                aria-label="Phóng to toàn màn hình 16:9"
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-sand-300 bg-sand-50 px-3.5 py-2 text-sm font-semibold text-bark-900 transition-colors hover:bg-sand-200 whitespace-nowrap"
              >
                <Maximize2 className="h-4 w-4 text-baobab-700" aria-hidden="true" />
                <span className="hidden sm:inline">Toàn màn 16:9</span>
              </button>
            </div>
          </div>

          {/* Dòng thông tin ngắn theo trạng thái cuộc đua */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-bark-700">
            {raceStatus === 'IDLE' && (
              <p>
                Bấm <strong className="text-sunset-700">Bắt đầu</strong> để cả lớp cùng xem toàn bộ <strong className="tabular-nums">{students.length}</strong> nhân vật chạy về Xê-ren-gê-ti trong khung hình 16:9. Học sinh <strong className="text-bark-900">về đích chậm nhất</strong> sẽ trả lời câu hỏi.
              </p>
            )}
            {raceStatus === 'RACING' && (
              <p className="font-medium text-baobab-900">
                {liveLeader ? (
                  <>
                    Dẫn đầu: <strong>{liveLeader}</strong>
                    <span aria-hidden="true"> · </span>
                    Đang ở cuối đoàn: <strong className="text-sunset-700">{liveTrailer}</strong>
                  </>
                ) : (
                  'Đoàn thám hiểm đang tăng tốc qua sa mạc Xa-ha-ra...'
                )}
              </p>
            )}
            {raceStatus === 'FINISHED' && lastPlaceRacer && (
              <p className="font-medium text-sunset-700">
                Lượt đua đã kết thúc · Học sinh về chót: <strong>{lastPlaceRacer.studentName}</strong>
              </p>
            )}

            <span className="text-xs text-bark-500 tabular-nums">
              {AFRICA_QUIZ_BANK.length} câu hỏi chuẩn SGK · Công bằng ngẫu nhiên 1/{students.length}
            </span>
          </div>

          {/* Đường đua 16:9 (hoặc phóng to toàn màn hình 16:9 cho máy chiếu) */}
          {isStageFullscreen ? (
            <div
              className="fixed inset-0 z-40 flex items-center justify-center bg-baobab-900 p-2 sm:p-4"
              role="region"
              aria-label="Sân khấu đường đua toàn màn hình 16:9"
            >
              <div className="flex aspect-[16/9] max-h-full w-full max-w-[calc((100vh-1rem)*16/9)] flex-col gap-2">
                <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 rounded-xl bg-sand-50/95 px-3 py-1.5 shadow-sm sm:px-4">
                  <div className="flex items-center gap-2 text-xs font-semibold text-bark-900 sm:text-sm">
                    <span className="font-display text-base font-extrabold text-baobab-900 sm:text-lg">
                      Đường Đua Xê-ren-gê-ti
                    </span>
                    <span className="hidden text-bark-500 sm:inline">
                      · {raceStatus === 'FINISHED' && lastPlaceRacer
                        ? `Về chót: ${lastPlaceRacer.studentName}`
                        : raceStatus === 'RACING' && liveTrailer
                          ? `Cuối đoàn: ${liveTrailer}`
                          : `${students.length} học sinh`}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      disabled={raceStatus === 'RACING'}
                      onClick={handleStartRace}
                      className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg bg-sunset-600 px-3 py-1 text-xs font-bold text-white transition-colors hover:bg-sunset-700 disabled:opacity-60 whitespace-nowrap sm:text-sm"
                    >
                      <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                      <span>{raceStatus === 'RACING' ? 'Đang đua...' : 'Bắt đầu'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleOpenQuestion(Boolean(lastPlaceRacer))}
                      className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-sand-300 bg-white px-2.5 py-1 text-xs font-semibold text-bark-900 hover:bg-sand-100 whitespace-nowrap sm:text-sm"
                    >
                      <HelpCircle className="h-3.5 w-3.5 text-sunset-600" aria-hidden="true" />
                      <span className="hidden sm:inline">Mở câu hỏi</span>
                    </button>
                    <button
                      type="button"
                      onClick={handlePlayAgain}
                      aria-label="Chơi lại"
                      className="inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-sand-300 bg-white px-2.5 py-1 text-xs font-semibold text-bark-900 hover:bg-sand-100 whitespace-nowrap"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={handleToggleSound}
                      aria-label={soundEnabled ? 'Tắt âm thanh' : 'Bật âm thanh'}
                      className="inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-sand-300 bg-white px-2.5 py-1 text-xs font-semibold text-bark-900 hover:bg-sand-100 whitespace-nowrap"
                    >
                      {soundEnabled ? (
                        <Volume2 className="h-3.5 w-3.5 text-baobab-700" aria-hidden="true" />
                      ) : (
                        <VolumeX className="h-3.5 w-3.5 text-bark-500" aria-hidden="true" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        playClickSound(soundEnabled);
                        setIsStageFullscreen(false);
                      }}
                      aria-label="Thu nhỏ khỏi chế độ 16:9"
                      className="inline-flex min-h-[34px] items-center gap-1 rounded-lg bg-baobab-800 px-2.5 py-1 text-xs font-semibold text-sand-50 hover:bg-baobab-900 whitespace-nowrap"
                    >
                      <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span className="hidden sm:inline">Thu nhỏ</span>
                    </button>
                  </div>
                </div>

                <div className="min-h-0 flex-1">
                  <RaceTrack
                    racers={racers}
                    status={raceStatus}
                    racePlan={racePlan}
                    isFullscreen
                    onRaceFinished={handleRaceFinished}
                    onLiveOrderChange={handleLiveOrderChange}
                    onProgressTick={handleProgressTick}
                  />
                </div>
              </div>
            </div>
          ) : (
            <RaceTrack
              racers={racers}
              status={raceStatus}
              racePlan={racePlan}
              onRaceFinished={handleRaceFinished}
              onLiveOrderChange={handleLiveOrderChange}
              onProgressTick={handleProgressTick}
            />
          )}

          {/* Bảng kết quả sau khi kết thúc lượt đua */}
          {raceStatus === 'FINISHED' && lastPlaceRacer && (
            <ResultBanner
              firstPlace={firstPlaceRacer}
              lastPlace={lastPlaceRacer}
              onOpenQuestion={() => handleOpenQuestion(true)}
              onPlayAgain={handlePlayAgain}
            />
          )}
        </section>

        {/* Tóm tắt nhanh kiến thức Bài 9 phục vụ trình chiếu */}
        <section
          id="diem-nho"
          className="overflow-hidden rounded-2xl border border-sand-300 bg-sand-50 shadow-sm"
        >
          <div className="grid items-stretch md:grid-cols-[300px_1fr]">
            <div className="relative overflow-hidden bg-sand-200">
              <img
                src={AFRICA_MAP_IMG}
                alt="Bản đồ minh họa vị trí địa lí, hoang mạc Xa-ha-ra, sông Nin và rừng xích đạo châu Phi"
                referrerPolicy="no-referrer"
                className="h-56 w-full object-cover md:h-full"
              />
            </div>

            <div className="flex flex-col justify-between p-5 sm:p-7">
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="font-display text-2xl font-bold text-baobab-900">
                    Điểm nhớ nhanh · Bài 9: Châu Phi
                  </h2>
                  <button
                    type="button"
                    onClick={() => handleOpenQuestion(false)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-sunset-700 transition-colors hover:text-sunset-600 hover:underline hover:underline-offset-4 whitespace-nowrap"
                  >
                    <BookOpen className="h-4 w-4" aria-hidden="true" />
                    <span>Rút ngẫu nhiên 1 câu ôn tập</span>
                  </button>
                </div>

                <div className="mt-5 grid gap-5 border-t border-sand-200 pt-5 sm:grid-cols-3">
                  <div>
                    <p className="font-display text-lg font-bold text-bark-900 tabular-nums">
                      ~30,3 triệu km²
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-bark-700">
                      Châu lục lớn thứ 3 thế giới. Xích đạo đi qua gần giữa, ngăn cách châu Á bởi Biển Đỏ và eo đất Xuy-ê.
                    </p>
                  </div>

                  <div>
                    <p className="font-display text-lg font-bold text-bark-900 tabular-nums">
                      Cao nguyên ~750 m
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-bark-700">
                      Gồm các sơn nguyên xen bồn địa, dãy Át-lát, đỉnh Ki-li-man-gia-rô; rất giàu vàng, kim cương, dầu mỏ, phốt phát.
                    </p>
                  </div>

                  <div>
                    <p className="font-display text-lg font-bold text-bark-900 tabular-nums">
                      Sông Nin ~6.650 km
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-bark-700">
                      Chảy qua hoang mạc Xa-ha-ra đổ ra Địa Trung Hải. Khí hậu nóng khô bậc nhất, môi trường đối xứng qua Xích đạo.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-sand-300/70 bg-sand-50/70">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-4 text-xs text-bark-500 sm:px-6">
          <span>SGK Lịch sử và Địa lí 7 · Kết nối tri thức với cuộc sống · Bài 9</span>
          <span>Lưu danh sách trực tiếp trên trình duyệt · Không cần đăng nhập</span>
        </div>
      </footer>

      <StudentListModal
        isOpen={isStudentModalOpen}
        currentStudents={students}
        onClose={() => setIsStudentModalOpen(false)}
        onSave={handleSaveStudents}
      />

      <QuizModal
        isOpen={isQuizModalOpen}
        question={currentQuestion}
        selectedRacer={quizForStudent}
        questionNumber={deckIndex + 1}
        totalQuestions={questionDeck.length}
        onClose={() => setIsQuizModalOpen(false)}
        onNextQuestion={advanceQuestion}
        onPlayAgain={handlePlayAgain}
        soundEnabled={soundEnabled}
      />
    </div>
  );
}
