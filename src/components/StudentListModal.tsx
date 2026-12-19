import { useEffect, useState } from 'react';
import { X, Users, RotateCcw, Trash2, Check } from 'lucide-react';
import { DEFAULT_STUDENTS, parseStudentInput } from '../data/characters';

interface StudentListModalProps {
  isOpen: boolean;
  currentStudents: string[];
  onClose: () => void;
  onSave: (students: string[]) => void;
}

export function StudentListModal({
  isOpen,
  currentStudents,
  onClose,
  onSave,
}: StudentListModalProps) {
  const [draft, setDraft] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      setDraft(currentStudents.join('\n'));
      setError('');
    }
  }, [isOpen, currentStudents]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const parsedPreview = parseStudentInput(draft);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (parsedPreview.length < 2) {
      setError('Vui lòng nhập ít nhất 2 học sinh để bắt đầu đường đua.');
      return;
    }
    if (parsedPreview.length > 45) {
      setError('Hiện tại đường đua hỗ trợ tối đa 45 học sinh mỗi lượt.');
      return;
    }
    onSave(parsedPreview);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-bark-900/55 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="student-modal-title"
      onClick={onClose}
    >
      <div
        className="animate-safari-pop-in w-full max-w-xl rounded-2xl border border-sand-300 bg-sand-50 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-sand-200 px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-baobab-100 text-baobab-800">
              <Users className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2
                id="student-modal-title"
                className="font-display text-2xl font-bold leading-tight text-baobab-900"
              >
                Nhập danh sách học sinh
              </h2>
              <p className="text-sm text-bark-500">
                Mỗi dòng một tên · Tự động lưu trên trình duyệt
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng cửa sổ nhập danh sách"
            className="flex h-10 w-10 items-center justify-center rounded-lg text-bark-500 transition-colors hover:bg-sand-200 hover:text-bark-900 focus-visible:outline-2 focus-visible:outline-sunset-600"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-6">
          <div>
            <div className="mb-2 flex items-center justify-between gap-2 text-sm">
              <label htmlFor="student-textarea" className="font-semibold text-bark-900">
                Danh sách lớp học
              </label>
              <span className="tabular-nums text-bark-500">
                Đã nhận: <strong className="text-baobab-800">{parsedPreview.length}</strong> học sinh
              </span>
            </div>
            <textarea
              id="student-textarea"
              value={draft}
              onChange={(e) => {
                setDraft(e.target.value);
                if (error) setError('');
              }}
              rows={9}
              placeholder={'Ví dụ:\nNguyễn Minh An\nTrần Gia Bảo\nLê Hoàng Châu'}
              className="safari-scroll w-full rounded-xl border border-sand-300 bg-white px-4 py-3 text-base leading-relaxed text-bark-900 placeholder:text-bark-500/60 focus:border-baobab-600 focus:outline-none focus:ring-2 focus:ring-baobab-600/20"
            />
            <p className="mt-2 text-xs text-bark-500">
              Có thể dán trực tiếp từ Excel/Word; ứng dụng tự loại bỏ số thứ tự đầu dòng và tên trùng lặp.
            </p>
            {error && (
              <p role="alert" className="mt-2 text-sm font-semibold text-sunset-700">
                {error}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setDraft(DEFAULT_STUDENTS.join('\n'));
                  setError('');
                }}
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-sand-300 bg-sand-100 px-3 py-2 text-sm font-semibold text-bark-700 transition-colors hover:bg-sand-200 whitespace-nowrap"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>Tải mẫu 10 em</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setDraft('');
                  setError('');
                }}
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-sand-300 bg-white px-3 py-2 text-sm font-semibold text-bark-700 transition-colors hover:bg-sand-100 whitespace-nowrap"
              >
                <Trash2 className="h-4 w-4" aria-hidden="true" />
                <span>Xóa tất cả</span>
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex min-h-[44px] items-center rounded-lg px-4 py-2 text-sm font-semibold text-bark-700 transition-colors hover:bg-sand-200 whitespace-nowrap"
              >
                Hủy
              </button>
              <button
                type="submit"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-baobab-800 px-5 py-2 text-sm font-semibold text-sand-50 shadow-sm transition-colors hover:bg-baobab-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-baobab-800 whitespace-nowrap"
              >
                <Check className="h-4 w-4" aria-hidden="true" />
                <span>Lưu danh sách</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
