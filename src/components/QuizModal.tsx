import { useEffect, useState } from 'react';
import { X, CheckCircle2, XCircle, Shuffle, RotateCcw, BookOpen } from 'lucide-react';
import type { QuizQuestion } from '../data/questions';
import type { RacerProfile } from '../utils/raceEngine';
import { SafariRunnerSvg } from './SafariRunnerSvg';
import { playClickSound, playCorrectSound, playWrongSound } from '../utils/sound';

interface QuizModalProps {
  isOpen: boolean;
  question: QuizQuestion | null;
  selectedRacer: RacerProfile | null;
  questionNumber: number;
  totalQuestions: number;
  onClose: () => void;
  onNextQuestion: () => void;
  onPlayAgain: () => void;
  soundEnabled: boolean;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;
const AFRICA_MAP_IMG = '/src/assets/images/quiz_map_illustration_1797648394739.jpg';

export function QuizModal({
  isOpen,
  question,
  selectedRacer,
  questionNumber,
  totalQuestions,
  onClose,
  onNextQuestion,
  onPlayAgain,
  soundEnabled,
}: QuizModalProps) {
  const [chosenIndex, setChosenIndex] = useState<number | null>(null);

  useEffect(() => {
    setChosenIndex(null);
  }, [question?.id, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (['1', '2', '3', '4'].includes(e.key) && chosenIndex === null) {
        const picked = Number(e.key) - 1;
        setChosenIndex(picked);
        if (picked === question?.correctIndex) {
          playCorrectSound(soundEnabled);
        } else {
          playWrongSound(soundEnabled);
        }
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose, chosenIndex, question, soundEnabled]);

  if (!isOpen || !question) return null;

  const isAnswered = chosenIndex !== null;
  const isCorrect = chosenIndex === question.correctIndex;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-bark-900/60 p-3 backdrop-blur-[2px] sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quiz-modal-title"
      onClick={onClose}
    >
      <div
        className="animate-safari-pop-in safari-scroll max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-sand-300 bg-sand-50 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Đầu hộp thoại */}
        <div className="flex items-start justify-between gap-4 border-b border-sand-200 bg-gradient-to-r from-baobab-900 to-baobab-800 px-5 py-4 text-sand-50 sm:px-7">
          <div className="flex items-center gap-3.5">
            {selectedRacer ? (
              <div className="flex h-14 w-16 shrink-0 items-center justify-center rounded-xl bg-sand-50/95 p-1 shadow-sm">
                <SafariRunnerSvg kind={selectedRacer.characterKind} className="h-11 w-14" />
              </div>
            ) : (
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-sand-50/15 text-amber-200">
                <BookOpen className="h-6 w-6" aria-hidden="true" />
              </div>
            )}
            <div>
              <p className="text-xs font-medium text-amber-200 sm:text-sm">
                {selectedRacer ? 'Học sinh về chót trả lời' : 'Ôn tập nhanh Bài 9 · Địa lí 7'}
                {' · '}
                {question.topic}
              </p>
              <h2
                id="quiz-modal-title"
                className="font-display text-2xl font-bold leading-tight text-white sm:text-3xl"
              >
                {selectedRacer ? selectedRacer.studentName : `Câu hỏi ${questionNumber}/${totalQuestions}`}
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng câu hỏi"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-sand-100/85 transition-colors hover:bg-white/15 hover:text-white focus-visible:outline-2 focus-visible:outline-amber-300"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Nội dung câu hỏi */}
        <div className="p-5 sm:p-7">
          <div className="grid gap-5 md:grid-cols-[1fr_180px] md:items-start">
            <div>
              <p className="mb-2 text-xs font-semibold text-bark-500 tabular-nums">
                Câu {questionNumber} / {totalQuestions}
                <span aria-hidden="true"> · </span>
                Chọn một đáp án đúng
              </p>
              <p className="font-display text-xl font-bold leading-snug text-bark-900 sm:text-2xl">
                {question.question}
              </p>
            </div>
            <div className="hidden overflow-hidden rounded-xl border border-sand-200 bg-sand-100 md:block">
              <img
                src={AFRICA_MAP_IMG}
                alt="Bản đồ minh họa tự nhiên châu Phi"
                referrerPolicy="no-referrer"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>

          {/* 4 đáp án A/B/C/D */}
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {question.options.map((opt, idx) => {
              const isSelectedOpt = chosenIndex === idx;
              const isRightOpt = idx === question.correctIndex;

              let buttonClasses =
                'border-sand-300 bg-white text-bark-900 hover:border-sunset-500 hover:bg-sunset-100/45';
              let letterClasses = 'bg-sand-200 text-bark-900';

              if (isAnswered) {
                if (isRightOpt) {
                  buttonClasses = 'border-baobab-700 bg-baobab-100 text-baobab-900';
                  letterClasses = 'bg-baobab-700 text-white';
                } else if (isSelectedOpt && !isRightOpt) {
                  buttonClasses = 'border-sunset-600 bg-sunset-100 text-sunset-700';
                  letterClasses = 'bg-sunset-600 text-white';
                } else {
                  buttonClasses = 'border-sand-200 bg-sand-100/70 text-bark-500 opacity-75';
                  letterClasses = 'bg-sand-200/80 text-bark-500';
                }
              }

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={isAnswered}
                  onClick={() => {
                    setChosenIndex(idx);
                    if (idx === question.correctIndex) {
                      playCorrectSound(soundEnabled);
                    } else {
                      playWrongSound(soundEnabled);
                    }
                  }}
                  className={`flex min-h-[60px] w-full items-center gap-3 rounded-xl border-2 px-4 py-3 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-baobab-700 disabled:cursor-default ${buttonClasses}`}
                >
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-sm font-bold ${letterClasses}`}
                  >
                    {OPTION_LETTERS[idx]}
                  </span>
                  <span className="flex-1 text-sm font-semibold leading-snug sm:text-base">
                    {opt}
                  </span>
                  {isAnswered && isRightOpt && (
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-baobab-700" aria-hidden="true" />
                  )}
                  {isAnswered && isSelectedOpt && !isRightOpt && (
                    <XCircle className="h-5 w-5 shrink-0 text-sunset-600" aria-hidden="true" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Phản hồi & giải thích ngắn gọn */}
          {isAnswered && (
            <div
              role="status"
              className={`animate-safari-pop-in mt-5 rounded-xl border p-4 ${
                isCorrect
                  ? 'border-baobab-600/40 bg-baobab-100/80 text-baobab-900'
                  : 'border-sunset-500/40 bg-sunset-100/80 text-bark-900'
              }`}
            >
              <div className="mb-1 flex items-center gap-2 font-display text-lg font-bold">
                {isCorrect ? (
                  <>
                    <CheckCircle2 className="h-5 w-5 text-baobab-700" aria-hidden="true" />
                    <span>Chính xác! Chúc mừng em trả lời đúng.</span>
                  </>
                ) : (
                  <>
                    <XCircle className="h-5 w-5 text-sunset-600" aria-hidden="true" />
                    <span>
                      Chưa chính xác. Đáp án đúng là {OPTION_LETTERS[question.correctIndex]}.
                    </span>
                  </>
                )}
              </div>
              <p className="text-sm leading-relaxed text-bark-700 sm:text-base">
                {question.explanation}
              </p>
            </div>
          )}

          {/* Thanh nút hành động */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-sand-200 pt-4">
            <button
              type="button"
              onClick={() => {
                playClickSound(soundEnabled);
                onNextQuestion();
              }}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-sand-300 bg-white px-4 py-2 text-sm font-semibold text-bark-900 transition-colors hover:bg-sand-100 whitespace-nowrap"
            >
              <Shuffle className="h-4 w-4 text-baobab-700" aria-hidden="true" />
              <span>Câu hỏi khác</span>
            </button>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={onPlayAgain}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-sunset-600 px-5 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-sunset-700 whitespace-nowrap"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>Chơi lại</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex min-h-[44px] items-center rounded-lg px-4 py-2 text-sm font-semibold text-bark-700 transition-colors hover:bg-sand-200 whitespace-nowrap"
              >
                Đóng
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
