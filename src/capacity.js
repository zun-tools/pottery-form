export const CAPACITY = 12;
export function checkCapacity(bookings, count) {
  const left = CAPACITY - bookings.reduce((sum, b) => sum + b.count, 0);
  if (count <= left) return {};
  if (left <= 0) return { count: `定員${CAPACITY}人に達したため、受付を終了しました` };
  return { count: `定員${CAPACITY}人を超えるため受け付けできません（残り${left}人）` };
}
