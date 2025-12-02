// Simple verification that animation-map.json is readable and contains all required IDs.
// This runs after export in the build script and will exit non-zero on failure.

const fs = require("fs");
const path = require("path");

const mapPath = path.join(process.cwd(), "animation-map.json");

try {
  const raw = fs.readFileSync(mapPath, "utf8");
  const json = JSON.parse(raw);
  if (!Array.isArray(json.animations) || json.animations.length === 0) {
    console.error("animation-map.json has no animations array.");
    process.exit(1);
  }
  const missingIds = json.animations.filter((a) => !a.id).length;
  if (missingIds > 0) {
    console.error("animation-map.json contains entries without IDs.");
    process.exit(1);
  }
  console.log(
    `animation-map.json verification passed with ${json.animations.length} animations.`
  );
} catch (e) {
  console.error("Failed to verify animation-map.json:", e.message);
  process.exit(1);
}


