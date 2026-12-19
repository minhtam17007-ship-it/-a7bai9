export type CharacterKind =
  | 'lion'
  | 'giraffe'
  | 'zebra'
  | 'elephant'
  | 'rhino'
  | 'cheetah'
  | 'ostrich'
  | 'camel'
  | 'jeep'
  | 'hippo'
  | 'antelope'
  | 'gorilla';

export interface SafariCharacterMeta {
  kind: CharacterKind;
  label: string;
  accentColor: string;
}

export const SAFARI_CHARACTERS: readonly SafariCharacterMeta[] = [
  { kind: 'lion', label: 'Sư tử', accentColor: '#D97706' },
  { kind: 'giraffe', label: 'Hươu cao cổ', accentColor: '#CA8A04' },
  { kind: 'zebra', label: 'Ngựa vằn', accentColor: '#374151' },
  { kind: 'elephant', label: 'Voi con', accentColor: '#64748B' },
  { kind: 'jeep', label: 'Xe thám hiểm', accentColor: '#2B664B' },
  { kind: 'cheetah', label: 'Báo săn', accentColor: '#EA580C' },
  { kind: 'rhino', label: 'Tê giác', accentColor: '#57534E' },
  { kind: 'camel', label: 'Lạc đà', accentColor: '#B45309' },
  { kind: 'ostrich', label: 'Đà điểu', accentColor: '#BE123C' },
  { kind: 'hippo', label: 'Hà mã', accentColor: '#6D28D9' },
  { kind: 'antelope', label: 'Linh dương', accentColor: '#A16207' },
  { kind: 'gorilla', label: 'Khỉ đột', accentColor: '#1F2937' },
];

export const DEFAULT_STUDENTS: string[] = [
  'Nguyễn Minh An',
  'Trần Gia Bảo',
  'Lê Hoàng Châu',
  'Phạm Đức Duy',
  'Võ Thảo Hà',
  'Hoàng Quốc Khánh',
  'Đặng Ngọc Linh',
  'Bùi Tuấn Minh',
  'Đỗ Phương Nhi',
  'Huỳnh Anh Thư',
];

export const STUDENT_LIST_STORAGE_KEY = 'serengeti_race_students_v1';

export function parseStudentInput(raw: string): string[] {
  const seen = new Set<string>();
  const lines = raw
    .split(/[\n;]+/)
    .map((line) =>
      line
        .replace(/^\s*\d+[.)\-\s]+/, '')
        .replace(/\s+/g, ' ')
        .trim()
    )
    .filter((name) => name.length > 0);

  const unique: string[] = [];
  for (const name of lines) {
    const normalized = name.toLowerCase();
    if (!seen.has(normalized)) {
      seen.add(normalized);
      unique.push(name);
    }
  }
  return unique;
}
