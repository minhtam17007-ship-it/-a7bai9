import { useEffect, useRef, useState } from 'react';
import { Flag, MapPin, Trees, Sun } from 'lucide-react';
import { evaluateProgress, type RacePlan, type RacerProfile } from '../utils/raceEngine';
import { SafariRunnerSvg } from './SafariRunnerSvg';

export type RaceStatus = 'IDLE' | 'RACING' | 'FINISHED';

interface RaceTrackProps {
  racers: RacerProfile[];
  status: RaceStatus;
  racePlan: RacePlan | null;
  isFullscreen?: boolean;
  onRaceFinished: (plan: RacePlan) => void;
  onLiveOrderChange?: (leadingName: string, trailingName: string) => void;
  onProgressTick?: (ratio: number) => void;
}

const TRACK_BG_IMAGE = '/src/assets/images/african_track_bg_1797648390827.jpg';

export function RaceTrack({
  racers,
  status,
  racePlan,
  isFullscreen = false,
  onRaceFinished,
  onLiveOrderChange,
  onProgressTick,
}: RaceTrackProps) {
  const trackAreaRef = useRef<HTMLDivElement | null>(null);
  const runnerRefs = useRef<Map<string, HTMLDivElement>>(new Map());
  const progressFillRef = useRef<HTMLDivElement | null>(null);
  const [trackWidth, setTrackWidth] = useState(960);
  const lastLiveUpdateRef = useRef(0);
  const onRaceFinishedRef = useRef(onRaceFinished);
  const onLiveOrderChangeRef = useRef(onLiveOrderChange);
  const onProgressTickRef = useRef(onProgressTick);

  useEffect(() => {
    onRaceFinishedRef.current = onRaceFinished;
  }, [onRaceFinished]);

  useEffect(() => {
    onLiveOrderChangeRef.current = onLiveOrderChange;
  }, [onLiveOrderChange]);

  useEffect(() => {
    onProgressTickRef.current = onProgressTick;
  }, [onProgressTick]);

  useEffect(() => {
    const el = trackAreaRef.current;
    if (!el) return;

    const updateWidth = () => {
      setTrackWidth(el.clientWidth || 960);
    };
    updateWidth();

    const observer = new ResizeObserver(updateWidth);
    observer.observe(el);
    return () => observer.disconnect();
  }, [isFullscreen, racers.length]);

  const count = racers.length;
  const isCompactWidth = trackWidth < 560;
  const isUltraDense = count > 22;
  const isDense = count > 14 && count <= 22;

  // Khi có nhiều học sinh, thu gọn chiều rộng thẻ tên & hình nhân vật để tất cả luôn gọn trong 1 màn hình 16:9
  const startInset = isCompactWidth ? 6 : 12;
  const finishInset = isCompactWidth ? 28 : 48;
  const laneNumWidth = isUltraDense ? 16 : 20;
  const nameBoxWidth = isCompactWidth
    ? isUltraDense
      ? 72
      : 84
    : isUltraDense
      ? 116
      : isDense
        ? 124
        : 136;
  const svgWidth = isCompactWidth
    ? isUltraDense
      ? 24
      : isDense
        ? 30
        : 40
    : isUltraDense
      ? 28
      : isDense
        ? 38
        : 54;
  const runnerGap = isCompactWidth || isUltraDense ? 4 : 6;
  const totalRunnerWidth = nameBoxWidth + runnerGap + svgWidth;

  const finishLineX = trackWidth - finishInset - 2;
  const maxTravelX = Math.max(
    48,
    finishLineX - startInset - laneNumWidth - totalRunnerWidth + (isUltraDense ? 4 : 10)
  );

  // Đồng bộ vị trí khi IDLE hoặc FINISHED
  useEffect(() => {
    if (status === 'IDLE') {
      racers.forEach((r) => {
        const el = runnerRefs.current.get(r.id);
        if (el) {
          el.style.transform = `translate3d(0px, 0px, 0px)`;
        }
      });
      if (progressFillRef.current) {
        progressFillRef.current.style.transform = 'scaleX(0)';
      }
      onProgressTickRef.current?.(0);
    } else if (status === 'FINISHED' && racePlan) {
      racers.forEach((r) => {
        const el = runnerRefs.current.get(r.id);
        if (el) {
          const isLast = r.id === racePlan.lastPlaceId;
          const finalX = isLast ? maxTravelX * 0.94 : maxTravelX;
          el.style.transform = `translate3d(${finalX.toFixed(1)}px, 0px, 0px)`;
        }
      });
      if (progressFillRef.current) {
        progressFillRef.current.style.transform = 'scaleX(1)';
      }
      onProgressTickRef.current?.(1);
    }
  }, [status, racers, racePlan, maxTravelX]);

  // Vòng lặp hoạt ảnh 60fps bằng requestAnimationFrame
  useEffect(() => {
    if (status !== 'RACING' || !racePlan) return;

    let rafId = 0;
    const startTime = performance.now();
    lastLiveUpdateRef.current = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      let leadingId = racePlan.racers[0]?.id ?? '';
      let leadingProg = -1;
      let trailingId = racePlan.racers[0]?.id ?? '';
      let trailingProg = 2;

      for (const racer of racePlan.racers) {
        const item = racePlan.items.get(racer.id);
        if (!item) continue;

        const p = evaluateProgress(item, elapsed);
        const x = p * maxTravelX;

        const el = runnerRefs.current.get(racer.id);
        if (el) {
          el.style.transform = `translate3d(${x.toFixed(1)}px, 0px, 0px)`;
        }

        if (p > leadingProg) {
          leadingProg = p;
          leadingId = racer.id;
        }
        if (p < trailingProg) {
          trailingProg = p;
          trailingId = racer.id;
        }
      }

      const overall = Math.min(1, elapsed / racePlan.totalDurationMs);
      if (progressFillRef.current) {
        progressFillRef.current.style.transform = `scaleX(${overall.toFixed(4)})`;
      }
      onProgressTickRef.current?.(overall);

      if (onLiveOrderChangeRef.current && now - lastLiveUpdateRef.current > 180) {
        lastLiveUpdateRef.current = now;
        const leadName = racePlan.racers.find((r) => r.id === leadingId)?.studentName ?? '';
        const trailName = racePlan.racers.find((r) => r.id === trailingId)?.studentName ?? '';
        onLiveOrderChangeRef.current(leadName, trailName);
      }

      if (elapsed < racePlan.totalDurationMs) {
        rafId = requestAnimationFrame(tick);
      } else {
        onRaceFinishedRef.current(racePlan);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [status, racePlan, maxTravelX]);

  const setRunnerRef = (id: string) => (el: HTMLDivElement | null) => {
    if (el) {
      runnerRefs.current.set(id, el);
    } else {
      runnerRefs.current.delete(id);
    }
  };

  return (
    <div
      className={`relative flex w-full flex-col overflow-hidden rounded-2xl border border-sand-300 bg-sand-50 shadow-sm ${
        isFullscreen ? 'h-full' : 'aspect-[16/9]'
      }`}
    >
      {/* Thanh địa danh hành trình từ Xa-ha-ra -> Xa van -> Xê-ren-gê-ti */}
      <div className="relative z-10 flex shrink-0 items-center justify-between gap-2 border-b border-sand-300/80 bg-sand-50/95 px-3 py-1.5 text-[11px] font-semibold text-bark-700 sm:px-5 sm:py-2 sm:text-xs">
        <div className="flex items-center gap-1.5 whitespace-nowrap">
          <Sun className="h-3.5 w-3.5 shrink-0 text-amber-600" aria-hidden="true" />
          <span>Sa mạc Xa-ha-ra</span>
        </div>
        <div className="hidden items-center gap-1.5 whitespace-nowrap text-baobab-700 sm:flex">
          <Trees className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>Đồng cỏ Xa van</span>
        </div>
        <div className="flex items-center gap-1.5 whitespace-nowrap text-sunset-700">
          <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>Trạm bảo tồn Xê-ren-gê-ti</span>
        </div>
      </div>

      {/* Thanh tiến độ tổng mảnh dưới địa danh */}
      <div className="relative h-1 w-full shrink-0 overflow-hidden bg-sand-200/80">
        <div
          ref={progressFillRef}
          className="h-full w-full origin-left bg-gradient-to-r from-amber-500 via-baobab-600 to-sunset-500"
          style={{ transform: 'scaleX(0)' }}
        />
      </div>

      {/* Không gian đường đua 16:9 - luôn hiển thị TOÀN BỘ học sinh cùng lúc không cần cuộn */}
      <div ref={trackAreaRef} className="relative min-h-0 flex-1 w-full overflow-hidden">
        {/* Nền tranh minh họa thiên nhiên châu Phi */}
        <div className="pointer-events-none absolute inset-0 z-0">
          <img
            src={TRACK_BG_IMAGE}
            alt="Cảnh quan sa mạc Xa-ha-ra chuyển sang đồng cỏ xa van cây bao báp và trạm bảo tồn Xê-ren-gê-ti"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-center opacity-85"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-sand-100/55 via-sand-100/32 to-amber-950/20" />
        </div>

        {/* Vạch xuất phát (trái) */}
        <div
          className="pointer-events-none absolute top-0 bottom-0 z-10 w-0.5 border-r-2 border-dashed border-bark-700/45"
          style={{ left: `${startInset + 2}px` }}
          aria-hidden="true"
        />

        {/* Vạch đích Trạm bảo tồn (phải) */}
        <div
          className="pointer-events-none absolute top-0 bottom-0 z-10 flex flex-col items-center py-1"
          style={{ right: `${finishInset - 14}px` }}
          aria-hidden="true"
        >
          <div className="flex h-full w-3.5 flex-col overflow-hidden rounded-sm border border-bark-900/40 bg-white/80 shadow-sm sm:w-4">
            {Array.from({ length: 24 }).map((_, i) => (
              <div key={i} className="grid flex-1 grid-cols-2">
                <div className={i % 2 === 0 ? 'bg-bark-900' : 'bg-sand-50'} />
                <div className={i % 2 === 0 ? 'bg-sand-50' : 'bg-bark-900'} />
              </div>
            ))}
          </div>
        </div>

        {/* Nhãn cờ đích nhỏ góc trên phải */}
        <div
          className="pointer-events-none absolute top-1.5 right-1.5 z-20 flex items-center gap-1 rounded bg-baobab-900/90 px-1.5 py-0.5 text-[10px] font-semibold text-sand-50 shadow-sm"
          aria-hidden="true"
        >
          <Flag className="h-3 w-3 text-amber-300" />
          <span className="hidden sm:inline">Đích</span>
        </div>

        {/* Lưới chia đều tất cả các làn trong khung 16:9 - KHÔNG cuộn */}
        <div
          className="relative z-20 grid h-full w-full divide-y divide-bark-900/12"
          style={{
            gridTemplateRows: `repeat(${Math.max(1, count)}, minmax(0, 1fr))`,
          }}
        >
          {racers.map((racer, idx) => {
            const isFinished = status === 'FINISHED';
            const isLastPlace = isFinished && racePlan?.lastPlaceId === racer.id;
            const isFirstPlace = isFinished && racePlan?.firstPlaceId === racer.id;
            const rank =
              isFinished && racePlan ? (racePlan.items.get(racer.id)?.finishRank ?? idx) + 1 : null;

            return (
              <div
                key={racer.id}
                className={`relative flex min-h-0 items-center transition-colors duration-200 ${
                  isLastPlace
                    ? 'bg-sunset-500/26 ring-1 ring-inset ring-sunset-600'
                    : idx % 2 === 0
                      ? 'bg-sand-50/18'
                      : 'bg-baobab-900/8'
                }`}
                style={{
                  paddingLeft: `${startInset}px`,
                }}
              >
                {/* Số làn bên trái */}
                <span
                  className={`pointer-events-none shrink-0 font-bold tabular-nums leading-none text-bark-900/65 ${
                    isUltraDense ? 'text-[9px]' : 'text-[10px] sm:text-xs'
                  }`}
                  style={{ width: `${laneNumWidth}px` }}
                  aria-hidden="true"
                >
                  {idx + 1}
                </span>

                {/* Khối nhân vật + tên học sinh di chuyển ngang */}
                <div
                  ref={setRunnerRef(racer.id)}
                  className="relative flex h-full min-h-0 items-center will-change-transform"
                  style={{ gap: `${runnerGap}px` }}
                >
                  {/* Khói bụi khi đang chạy */}
                  {status === 'RACING' && !isUltraDense && (
                    <span
                      aria-hidden="true"
                      className="animate-safari-dust pointer-events-none absolute -left-2 bottom-[15%] h-2.5 w-2.5 rounded-full bg-amber-100/90"
                    />
                  )}

                  {/* Nhãn tên học sinh (chiều rộng đồng đều để mũi mọi nhân vật thẳng hàng) */}
                  <div
                    className={`flex shrink-0 items-center justify-between gap-1 rounded px-1.5 shadow-sm transition-colors ${
                      isUltraDense ? 'h-[90%] max-h-[18px] py-0' : isDense ? 'h-[86%] max-h-[26px] py-0' : 'py-0.5 sm:rounded-md sm:px-2'
                    } ${
                      isLastPlace
                        ? 'bg-sunset-600 text-white'
                        : isFirstPlace
                          ? 'bg-baobab-800 text-sand-50'
                          : 'border border-sand-300/90 bg-sand-50/95 text-bark-900'
                    }`}
                    style={{ width: `${nameBoxWidth}px` }}
                  >
                    <span
                      className={`truncate font-bold leading-none ${
                        isUltraDense
                          ? 'text-[9px] sm:text-[10px]'
                          : isDense
                            ? 'text-[10px] sm:text-[11px]'
                            : 'text-[10px] sm:text-xs'
                      }`}
                    >
                      {racer.studentName}
                    </span>
                    {isLastPlace && (
                      <span
                        className={`shrink-0 font-bold leading-none text-amber-100 ${
                          isUltraDense ? 'text-[8px]' : 'text-[9px] sm:text-[10px]'
                        }`}
                      >
                        Chót
                      </span>
                    )}
                    {isFirstPlace && !isLastPlace && (
                      <span
                        className={`shrink-0 font-bold leading-none text-emerald-200 ${
                          isUltraDense ? 'text-[8px]' : 'text-[9px] sm:text-[10px]'
                        }`}
                      >
                        #1
                      </span>
                    )}
                    {!isLastPlace && !isFirstPlace && rank !== null && !isUltraDense && (
                      <span className="shrink-0 text-[9px] leading-none text-bark-500 tabular-nums">
                        #{rank}
                      </span>
                    )}
                  </div>

                  {/* Nhân vật thú / xe thám hiểm tự co giãn vừa khít chiều cao làn */}
                  <div
                    className={`relative flex h-full shrink-0 items-center justify-center drop-shadow-[0_1px_2px_rgba(42,29,19,0.28)] ${
                      status === 'RACING'
                        ? racer.characterKind === 'jeep'
                          ? 'animate-safari-jeep'
                          : 'animate-safari-bob'
                        : isLastPlace
                          ? 'animate-safari-celebrate'
                          : ''
                    }`}
                    style={{ width: `${svgWidth}px` }}
                  >
                    <SafariRunnerSvg
                      kind={racer.characterKind}
                      className="h-[88%] max-h-12 w-full object-contain"
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
