// 全角の数字と、日本語入力で混ざりやすいハイフン類（－ ー − など）を半角にそろえる
export function toHalfWidth(v) {
  return v
    .replace(/[０-９]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xfee0))
    .replace(/[\u2010-\u2015\u2212\u30fc\uff0d\uff70]/g, '-');
}
export function normalizeForm(f) {
  return {
    ...f,
    phone: toHalfWidth(f.phone ?? ''),
    zip: toHalfWidth(f.zip ?? ''),
    count: toHalfWidth(f.count ?? ''),
  };
}
