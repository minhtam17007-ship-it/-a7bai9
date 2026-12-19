import { SAFARI_CHARACTERS, type CharacterKind } from '../data/characters';
import { fairRandom, randomRange, shuffleFair } from './random';

export interface RacerProfile {
  id: string;
  studentName: string;
  characterKind: CharacterKind;
  characterLabel: string;
  accentColor: string;
  laneIndex: number;
}

export interface RacePlanItem {
  racerId: string;
  finishRank: number; // 0 = về nhất, n - 1 = về chót (được chọn trả lời câu hỏi)
  durationMs: number;
  waypoints: Array<{ t: number; p: number }>; // Đơn điệu tăng từ (0, 0) đến (1, 1)
}

export interface RacePlan {
  racers: RacerProfile[];
  items: Map<string, RacePlanItem>;
  orderedIds: string[]; // Thứ tự về đích từ nhất đến chót
  lastPlaceId: string;
  firstPlaceId: string;
  totalDurationMs: number;
}

/**
 * Gán mỗi học sinh một nhân vật châu Phi sinh động (xoay vòng nếu lớp > 12 học sinh).
 */
export function buildRacerProfiles(students: string[]): RacerProfile[] {
  const charPool = shuffleFair(SAFARI_CHARACTERS);
  return students.map((studentName, idx) => {
    const meta = charPool[idx % charPool.length];
    return {
      id: `racer-${idx}-${studentName}`,
      studentName,
      characterKind: meta.kind,
      characterLabel: meta.label,
      accentColor: meta.accentColor,
      laneIndex: idx,
    };
  });
}

/**
 * Tạo đường cong tốc độ tự nhiên với các pha bứt tốc / nghỉ chân ngẫu nhiên.
 * Đảm bảo tiến độ luôn tăng mượt mà và tới vạch đích đúng tại t = 1.
 */
function generateWaypoints(finishRank: number, totalRacers: number): Array<{ t: number; p: number }> {
  const segments = 5;
  // Tạm tạo các bước thời gian và bước quãng đường có dao động mạnh để tạo cảm giác hồi hộp
  const timeWeights: number[] = [];
  const progWeights: number[] = [];

  for (let i = 0; i < segments; i++) {
    timeWeights.push(randomRange(0.75, 1.25));
    // Thêm một chút "giả vờ dẫn đầu rồi chậm lại" ở đoạn giữa cho kịch tính!
    let paceBias = randomRange(0.55, 1.6);
    if (finishRank === totalRacers - 1 && i === 1 && fairRandom() < 0.55) {
      paceBias = randomRange(1.2, 1.7);
    } else if (finishRank === totalRacers - 1 && i === segments - 1) {
      paceBias = randomRange(0.45, 0.85);
    }
    progWeights.push(paceBias);
  }

  const totalT = timeWeights.reduce((a, b) => a + b, 0);
  const totalP = progWeights.reduce((a, b) => a + b, 0);

  const points: Array<{ t: number; p: number }> = [{ t: 0, p: 0 }];
  let accT = 0;
  let accP = 0;

  for (let i = 0; i < segments - 1; i++) {
    accT += timeWeights[i] / totalT;
    accP += progWeights[i] / totalP;
    points.push({ t: accT, p: Math.min(0.96, accP) });
  }
  points.push({ t: 1, p: 1 });

  return points;
}

/**
 * Tạo kế hoạch cuộc đua hoàn toàn công bằng:
 * Dùng Fisher-Yates (crypto.getRandomValues) để xếp hạng ngẫu nhiên đồng đều,
 * bảo đảm mọi học sinh có xác suất về chót đúng bằng 1 / N.
 */
export function createFairRacePlan(racers: RacerProfile[], reducedMotion = false): RacePlan {
  const shuffled = shuffleFair(racers);
  const n = shuffled.length;

  const minDuration = reducedMotion ? 1300 : 6200;
  const maxDuration = reducedMotion ? 1850 : 9400;
  const span = maxDuration - minDuration;

  const items = new Map<string, RacePlanItem>();
  let totalDurationMs = maxDuration;

  shuffled.forEach((racer, rank) => {
    // Khoảng cách thời gian giữa các hạng tăng nhẹ nhưng vẫn sát nút đầy kịch tính
    const normalizedRank = n > 1 ? rank / (n - 1) : 1;
    // Đảm bảo thứ tự về đích tuyệt đối khớp với rank
    const jitter = n > 1 ? randomRange(-0.12, 0.12) * (span / Math.max(n, 3)) : 0;
    let durationMs = minDuration + normalizedRank * span + jitter;

    if (rank === n - 1) {
      // Người về chót luôn có khoảng cách rõ ràng tối thiểu ~320ms để cả lớp dễ nhìn thấy
      durationMs = reducedMotion ? 1950 : 9750;
      totalDurationMs = durationMs;
    } else if (rank === 0) {
      durationMs = Math.min(durationMs, minDuration + (reducedMotion ? 80 : 250));
    }

    // Clamp chặt để không bao giờ đảo hạng ngoài ý muốn
    const maxAllowed =
      rank === n - 1
        ? totalDurationMs
        : minDuration + ((rank + 0.85) / Math.max(1, n - 1)) * (span - (reducedMotion ? 120 : 350));
    durationMs = Math.min(durationMs, maxAllowed);

    items.set(racer.id, {
      racerId: racer.id,
      finishRank: rank,
      durationMs,
      waypoints: generateWaypoints(rank, n),
    });
  });

  // Đảm bảo nghiêm ngặt: duration của hạng i < duration của hạng i+1
  const orderedIds = shuffled.map((r) => r.id);
  for (let i = 1; i < orderedIds.length; i++) {
    const prev = items.get(orderedIds[i - 1])!;
    const curr = items.get(orderedIds[i])!;
    const minGap = i === orderedIds.length - 1 ? (reducedMotion ? 160 : 380) : reducedMotion ? 20 : 55;
    if (curr.durationMs <= prev.durationMs + minGap) {
      curr.durationMs = prev.durationMs + minGap;
    }
  }

  const lastDuration = items.get(orderedIds[orderedIds.length - 1])!.durationMs;

  return {
    racers,
    items,
    orderedIds,
    firstPlaceId: orderedIds[0],
    lastPlaceId: orderedIds[orderedIds.length - 1],
    totalDurationMs: lastDuration,
  };
}

/**
 * Nội suy mượt cubic ease-in-out giữa các điểm mốc để tính tiến độ p ∈ [0, 1] tại thời điểm elapsedMs.
 */
export function evaluateProgress(item: RacePlanItem, elapsedMs: number): number {
  if (elapsedMs <= 0) return 0;
  if (elapsedMs >= item.durationMs) return 1;

  const t = elapsedMs / item.durationMs;
  const pts = item.waypoints;

  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i];
    const b = pts[i + 1];
    if (t >= a.t && t <= b.t) {
      const localT = (t - a.t) / Math.max(0.0001, b.t - a.t);
      // Smoothstep easing nhẹ tạo nhịp chạy mềm mại như hoạt hình
      const eased = localT * localT * (3 - 2 * localT);
      return a.p + (b.p - a.p) * eased;
    }
  }
  return 1;
}
