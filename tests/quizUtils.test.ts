import test from "node:test";
import assert from "node:assert/strict";
import {
  analyzeRiskDrivers,
  buildPredictPayload,
  buildProbabilitySummary,
  buildSpeechSummary,
  clearHistory,
  deleteHistoryEntry,
  DEMO_SAMPLE,
  formatApiError,
  formatSubmittedValue,
  loadHistory,
  saveHistoryEntry,
  TEST_PRESETS,
  validateQuizValues,
} from "../src/quizUtils.ts";

const makeMemoryStorage = () => {
  const store = new Map<string, string>();
  return {
    getItem: (k: string) => store.get(k) ?? null,
    setItem: (k: string, v: string) => {
      store.set(k, v);
    },
    removeItem: (k: string) => {
      store.delete(k);
    },
  };
};

test("validateQuizValues rejects empty fields and out-of-range numeric bounds", () => {
  const emptyErrors = validateQuizValues({});
  assert.equal(Object.keys(emptyErrors).length, 13);

  const rangeErrors = validateQuizValues({
    ...DEMO_SAMPLE,
    age: 16,
    trestbps: 260,
    chol: 800,
    thalach: 230,
    oldpeak: 8,
  });
  assert.match(rangeErrors.age, /18 sampai 90/);
  assert.match(rangeErrors.trestbps, /70 sampai 220/);
  assert.match(rangeErrors.chol, /85 sampai 600/);
  assert.match(rangeErrors.thalach, /60 sampai 210/);
  assert.match(rangeErrors.oldpeak, /0 sampai 6\.5/);
});

test("validateQuizValues and buildPredictPayload accept valid clinical input", () => {
  assert.deepEqual(validateQuizValues(DEMO_SAMPLE), {});
  const payload = buildPredictPayload(DEMO_SAMPLE);
  assert.equal(payload.age, 63);
  assert.equal(payload.thal, 7);
});

test("formatApiError parses FastAPI 422 validation array cleanly", () => {
  const msg = formatApiError(
    [{ loc: ["body", "age"], msg: "Input should be >= 15" }],
    422
  );
  assert.equal(msg, "age: Input should be >= 15");
  assert.doesNotMatch(msg, /\[object Object\]/);
});

test("analyzeRiskDrivers prioritizes elevated risk drivers before normal values", () => {
  const drivers = analyzeRiskDrivers(DEMO_SAMPLE);
  assert.equal(drivers[0].status, "elevated");
  assert.ok(drivers.some((d) => d.key === "trestbps" && d.status === "elevated"));
  assert.ok(drivers.some((d) => d.key === "thal" && d.status === "elevated"));
});

test("formatSubmittedValue maps numeric codes to readable labels and units", () => {
  assert.equal(formatSubmittedValue("trestbps", 145), "145 mm Hg");
  assert.match(formatSubmittedValue("thal", 7), /Reversible defect/);
});

test("history helpers save, cap at 10, delete, and clear entries", () => {
  const storage = makeMemoryStorage();
  for (let i = 0; i < 12; i += 1) {
    saveHistoryEntry(
      {
        id: `id-${i}`,
        timestamp: `2026-12-02T10:00:0${i % 10}.000Z`,
        prediction: i % 2,
        probability: 0.4 + i * 0.02,
        values: DEMO_SAMPLE,
      },
      storage
    );
  }
  const loaded = loadHistory(storage);
  assert.equal(loaded.length, 10);
  assert.equal(loaded[0].id, "id-11");

  const afterDelete = deleteHistoryEntry("id-11", storage);
  assert.equal(afterDelete.length, 9);

  clearHistory(storage);
  assert.deepEqual(loadHistory(storage), []);
});

test("TEST_PRESETS covers low, medium, and high valid clinical profiles", () => {
  assert.equal(TEST_PRESETS.length, 3);
  assert.deepEqual(
    TEST_PRESETS.map((p) => p.id),
    ["low", "medium", "high"]
  );
  for (const preset of TEST_PRESETS) {
    assert.deepEqual(validateQuizValues(preset.values), {});
  }
});

test("buildProbabilitySummary and buildSpeechSummary explain risk zone accurately", () => {
  const highSummary = buildProbabilitySummary(0.5519, TEST_PRESETS[2].values);
  assert.match(highSummary.headline, /55\.2%/);
  assert.ok(highSummary.elevatedItems.length > 0);

  const lowSummary = buildProbabilitySummary(0.1436, TEST_PRESETS[0].values);
  assert.match(lowSummary.headline, /Risiko Rendah/);
  assert.equal(lowSummary.elevatedItems.length, 0);

  const speech = buildSpeechSummary(0.5519, 1, TEST_PRESETS[2].values);
  assert.match(speech, /55\.2 persen/);
  assert.match(speech, /Risiko Tinggi/);
  assert.match(speech, /bukan diagnosis dokter/);
});
