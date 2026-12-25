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
