// Checks a pasted Quran backup before it replaces saved data. Throws if anything is wrong.
import { C } from './data.js';
import { count, validate } from './math.js';

function validDate(s) {
  if (typeof s !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
  const d = new Date(s + 'T12:00:00');
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === s;
}
export function backupData(o) {
  if (
    !o ||
    typeof o !== 'object' ||
    Array.isArray(o) ||
    !Array.isArray(o.logs) ||
    !o.set ||
    typeof o.set !== 'object' ||
    Array.isArray(o.set)
  )
    throw 0;
  const s = o.set,
    base = s.base ?? 0,
    p = s.plan ?? null;
  if (
    !Number.isFinite(s.min) ||
    s.min < 1 ||
    typeof s.grace !== 'boolean' ||
    ![3, 7].includes(s.edit) ||
    !Number.isInteger(base) ||
    base < 0 ||
    base > 6236
  )
    throw 0;
  if (
    p !== null &&
    (typeof p !== 'object' ||
      Array.isArray(p) ||
      !Number.isInteger(p.days) ||
      p.days < 1 ||
      p.days > 1000 ||
      !validDate(p.start))
  )
    throw 0;
  const logs = o.logs.map((l) => {
    if (
      !l ||
      typeof l !== 'object' ||
      Array.isArray(l) ||
      typeof l.id !== 'string' ||
      l.id.length > 128 ||
      !validDate(l.date) ||
      !Array.isArray(l.s) ||
      l.s.length !== 2 ||
      !Array.isArray(l.e) ||
      l.e.length !== 2
    )
      throw 0;
    const [s1, a1] = l.s,
      [s2, a2] = l.e;
    if (
      !Number.isInteger(s1) ||
      s1 < 1 ||
      s1 > C.length ||
      !Number.isInteger(a1) ||
      a1 < 1 ||
      a1 > C[s1 - 1] ||
      !Number.isInteger(s2) ||
      s2 < 1 ||
      s2 > C.length ||
      !Number.isInteger(a2) ||
      a2 < 1 ||
      a2 > C[s2 - 1] ||
      validate(s1, a1, s2, a2) ||
      !Number.isSafeInteger(l.n) ||
      l.n !== count(s1, a1, s2, a2) ||
      !['read', 'mem', 'rev'].includes(l.t) ||
      typeof l.note !== 'string' ||
      l.note.length > 80 ||
      !Number.isSafeInteger(l.at) ||
      l.at < 0
    )
      throw 0;
    return {
      id: l.id,
      date: l.date,
      s: [s1, a1],
      e: [s2, a2],
      n: l.n,
      t: l.t,
      note: l.note,
      at: l.at,
    };
  });
  return {
    logs,
    set: {
      min: s.min,
      grace: s.grace,
      edit: s.edit,
      base,
      plan: p ? { days: p.days, start: p.start } : null,
    },
  };
}
