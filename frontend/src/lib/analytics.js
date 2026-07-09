// Обёртки над Яндекс.Метрикой. Счётчик подключается в public/index.html;
// пока он не подключён, вызовы безопасно ничего не делают.

export const METRIKA_ID = process.env.REACT_APP_METRIKA_ID;

export function reachGoal(goal, params) {
  try {
    if (typeof window !== "undefined" && typeof window.ym === "function" && METRIKA_ID) {
      window.ym(Number(METRIKA_ID), "reachGoal", goal, params);
    }
  } catch (e) {
    // аналитика не должна ломать сайт
  }
}

const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];
const UTM_STORAGE_KEY = "sk_utm";

// Сохраняем UTM-метки первого захода, чтобы передать их вместе с заявкой.
export function captureUtm() {
  try {
    const params = new URLSearchParams(window.location.search);
    const utm = {};
    let has = false;
    for (const key of UTM_KEYS) {
      const value = params.get(key);
      if (value) {
        utm[key] = value;
        has = true;
      }
    }
    if (has && !sessionStorage.getItem(UTM_STORAGE_KEY)) {
      sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(utm));
    }
  } catch (e) {
    // sessionStorage может быть недоступен (приватный режим) — не критично
  }
}

export function getUtm() {
  try {
    const raw = sessionStorage.getItem(UTM_STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch (e) {
    return {};
  }
}
