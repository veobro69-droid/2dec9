import animationMap from "../../animation-map.json";

const MOBILE_MAX = 640;
const TABLET_MAX = 1023;

function getViewportType() {
  if (typeof window === "undefined") return "desktop";
  const w = window.innerWidth;
  if (w <= MOBILE_MAX) return "mobile";
  if (w <= TABLET_MAX) return "tablet";
  return "desktop";
}

function adjustForViewport(initial, final) {
  const type = getViewportType();
  const factor =
    type === "mobile" ? 0.5 : type === "tablet" ? 0.7 : 1; // translate scaling

  const scaleTranslate = (value) => {
    if (typeof value === "number") return value * factor;
    return value;
  };

  const mapObj = (obj) => {
    if (!obj) return obj;
    const result = { ...obj };
    ["translateY"].forEach((key) => {
      if (key in result) {
        result[key] = scaleTranslate(result[key]);
      }
    });
    return result;
  };

  return {
    initial: mapObj(initial),
    final: mapObj(final)
  };
}

export function useAnimationMap(selector, trigger) {
  const entries = animationMap.animations.filter(
    (a) => a.selector === selector && (!trigger || a.trigger === trigger)
  );

  if (!entries.length) return null;

  const [entry] = entries;
  const { initial, final } = adjustForViewport(entry.initial, entry.final);

  const transition = {
    delay: (entry.startDelayMs || 0) / 1000,
    duration: (entry.durationMs || 0) / 1000,
    ease: entry.easing || "linear"
  };

  return {
    entry,
    initial: normalizeMotion(initial),
    animate: normalizeMotion(final),
    transition,
    staggerMs: entry.staggerMs || 0
  };
}

function normalizeMotion(obj) {
  if (!obj) return undefined;
  const out = { ...obj };
  if ("translateY" in out) {
    out.y = out.translateY;
    delete out.translateY;
  }
  return out;
}


