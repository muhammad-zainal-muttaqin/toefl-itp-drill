const prefix = 'ruang-structure-unit-v1:';
const pending = new Map();
let failed = false;

export function getUnitProgress(id) {
  if (pending.has(id)) return pending.get(id) ?? { practice: {}, index: 0 };
  try {
    return JSON.parse(localStorage.getItem(prefix + id)) ?? { practice: {}, index: 0 };
  } catch {
    failed = true;
    return { practice: {}, index: 0 };
  }
}

export function saveUnitProgress(id, progress) {
  try {
    if (progress) localStorage.setItem(prefix + id, JSON.stringify(progress));
    else localStorage.removeItem(prefix + id);
    pending.delete(id);
    failed = pending.size > 0;
  } catch {
    failed = true;
    pending.set(id, progress);
  }
}

export function unitStorageFailed() {
  return failed;
}
