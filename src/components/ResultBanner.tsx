import { HelpCircle, RotateCcw } from 'lucide-react';
import type { RacerProfile } from '../utils/raceEngine';
import { SafariRunnerSvg } from './SafariRunnerSvg';

interface ResultBannerProps {
  firstPlace: RacerProfile | null;
  lastPlace: RacerProfile;
  onOpenQuestion: () => void;
  onPlayAgain: () => void;
}

const STATION_BANNER_IMG = '/src/assets/images/serengeti_station_banner_1797648391750.jpg';

export function ResultBanner({
  firstPlace,
  lastPlace,
  onOpenQuestion,
  onPlayAgain,
}: ResultBannerProps) {
  return (
    <section
      aria-live="polite"
      className="animate-safari-pop-in overflow-hidden rounded-2xl border border-sunset-500/35 bg-sand-50 shadow-sm"
    >
      <div className="grid items-stretch md:grid-cols-[220px_1fr]">
        <div className="relative hidden overflow-hidden md:block">
          <img
            src={STATION_BANNER_IMG}
            alt="Trạm bảo tồn động vật hoang dã Xê-ren-gê-ti dưới ánh hoàng hôn"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
        </div>

        <div className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center sm:p-6">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-20 shrink-0 items-center justify-center rounded-xl bg-sunset-100 p-1.5">
              <SafariRunnerSvg kind={lastPlace.characterKind} className="h-12 w-16" />
            </div>
            <div>
              <p className="text-xs font-semibold text-sunset-700 sm:text-sm">
                Nhân vật về Trạm bảo tồn chậm nhất
              </p>
              <h2 className="font-display text-2xl font-extrabold leading-tight text-bark-900 sm:text-3xl">
                Mời em {lastPlace.studentName}
              </h2>
              <p className="mt-0.5 text-xs text-bark-500 sm:text-sm">
                Đại diện: {lastPlace.characterLabel}
                {firstPlace && firstPlace.id !== lastPlace.id && (
                  <>
                    <span aria-hidden="true"> · </span>
                    Về nhất: <strong className="text-baobab-800">{firstPlace.studentName}</strong>
                  </>
                )}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 sm:shrink-0">
            <button
              type="button"
              onClick={onOpenQuestion}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-sunset-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-sunset-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sunset-600 whitespace-nowrap sm:text-base"
            >
              <HelpCircle className="h-5 w-5" aria-hidden="true" />
              <span>Mở câu hỏi</span>
            </button>
            <button
              type="button"
              onClick={onPlayAgain}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-sand-300 bg-white px-4 py-2.5 text-sm font-semibold text-bark-900 transition-colors hover:bg-sand-100 whitespace-nowrap sm:text-base"
            >
              <RotateCcw className="h-4 w-4 text-baobab-700" aria-hidden="true" />
              <span>Chơi lại</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
