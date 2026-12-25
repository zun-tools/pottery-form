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
export function validatePhone(v) {
  return /^\d{10,11}$/.test(v.replaceAll('-', ''));
}
export function validateZip(v) {
  return /^\d{3}-?\d{4}$/.test(v);
}
export function validateCount(v) {
  return /^[1-6]$/.test(v);
}
export function validateForm(f) {
  const errors = {};
  if (!f.name?.trim()) errors.name = 'お名前を入力してください';
  if (!validatePhone(f.phone ?? '')) errors.phone = '電話番号が正しくありません';
  if (!validateZip(f.zip ?? '')) errors.zip = '郵便番号が正しくありません';
  if (!validateCount(f.count ?? '')) errors.count = '人数は1〜6で入力してください';
  return errors;
}
