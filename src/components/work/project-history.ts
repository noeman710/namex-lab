type Position = { offset: number; selected?: string };
const key = "namex-work-position";
let recent: Position = { offset: 0 };
let restoreFocus = false;

export function readWorkPosition() {
  try {
    const value = sessionStorage.getItem(key);
    if (value) {
      const parsed: Position = JSON.parse(value);
      if (Number.isFinite(parsed.offset)) recent = parsed;
    }
  } catch {
    /* Browser storage can be disabled. */
  }
  return recent;
}

export function saveWorkPosition(offset: number, selected = recent.selected) {
  recent = { offset, selected };
  try {
    sessionStorage.setItem(key, JSON.stringify(recent));
  } catch {
    /* Keep the in-memory position. */
  }
}

export function markProjectReturn() {
  restoreFocus = true;
}
export function takeProjectReturn() {
  const result = restoreFocus;
  restoreFocus = false;
  return result;
}
