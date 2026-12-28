/**
 * Unit tests for system module (calculateDimmerOpacity)
 * Copyright (c) 2026 Masanori SATAKE
 */

import test from 'node:test';
import assert from 'node:assert/strict';

import { calculateDimmerOpacity } from '../projects/app/src/lib/system.js';

const EPSILON = 1e-10;

function assertClose(actual, expected, message) {
  assert.ok(
    Math.abs(actual - expected) < EPSILON,
    `${message ? `${message}: ` : ''}expected ${expected}, got ${actual}`
  );
}

test('calculateDimmerOpacity Tests', async (t) => {
  await t.test('brightness percentages map inversely and clamp at 0.8', () => {
    assertClose(calculateDimmerOpacity(100), 0.0, '100% brightness');
    assertClose(calculateDimmerOpacity(80), 0.2, '80% brightness');
    assertClose(calculateDimmerOpacity(50), 0.5, '50% brightness');
    assertClose(calculateDimmerOpacity(20), 0.8, '20% brightness');
    assertClose(calculateDimmerOpacity(10), 0.8, '10% brightness clamps to 0.8');
    assertClose(calculateDimmerOpacity(0), 0.8, '0% brightness clamps to 0.8');
    assertClose(calculateDimmerOpacity(-20), 0.8, 'negative brightness clamps to 0.8');
    assertClose(calculateDimmerOpacity(150), 0.0, 'brightness above 100 clamps to 0.0');
  });

  await t.test('brightness decimals (0 to 1.0) are treated as percentages', () => {
    assertClose(calculateDimmerOpacity(1.0), 0.0, '1.0 brightness (100%)');
    assertClose(calculateDimmerOpacity(0.8), 0.2, '0.8 brightness (80%)');
    assertClose(calculateDimmerOpacity(0.5), 0.5, '0.5 brightness (50%)');
    assertClose(calculateDimmerOpacity(0.2), 0.8, '0.2 brightness (20%)');
    assertClose(calculateDimmerOpacity(0.1), 0.8, '0.1 brightness clamps to 0.8');
    assertClose(calculateDimmerOpacity(0.0), 0.8, '0.0 brightness clamps to 0.8');
  });

  await t.test('isBrightnessValue=false accepts opacity percentages and decimals', () => {
    // Percentages (> 1.0)
    assertClose(calculateDimmerOpacity(25, false), 0.25, '25% opacity');
    assertClose(calculateDimmerOpacity(50, false), 0.5, '50% opacity');
    assertClose(calculateDimmerOpacity(80, false), 0.8, '80% opacity');
    assertClose(calculateDimmerOpacity(100, false), 0.8, '100% opacity clamps to 0.8');
    assertClose(calculateDimmerOpacity(150, false), 0.8, '150% opacity clamps to 0.8');

    // Decimals (<= 1.0)
    assertClose(calculateDimmerOpacity(0, false), 0.0, '0.0 opacity');
    assertClose(calculateDimmerOpacity(0.3, false), 0.3, '0.3 opacity');
    assertClose(calculateDimmerOpacity(0.8, false), 0.8, '0.8 opacity');
    assertClose(calculateDimmerOpacity(1.0, false), 0.8, '1.0 opacity clamps to 0.8');
    assertClose(calculateDimmerOpacity(-0.5, false), 0.0, 'negative opacity clamps to 0.0');
  });

  await t.test('non-numeric values follow fallback conversion rules', () => {
    // NaN fallback sets numVal = 100
    assertClose(calculateDimmerOpacity('abc'), 0.0, 'non-numeric string (brightness)');
    assertClose(calculateDimmerOpacity(undefined), 0.0, 'undefined (brightness)');
    assertClose(calculateDimmerOpacity(NaN), 0.0, 'NaN (brightness)');
    assertClose(calculateDimmerOpacity('abc', false), 0.8, 'non-numeric string (opacity)');
    assertClose(calculateDimmerOpacity(undefined, false), 0.8, 'undefined (opacity)');
    assertClose(calculateDimmerOpacity(NaN, false), 0.8, 'NaN (opacity)');

    // Numeric strings are parsed by Number()
    assertClose(calculateDimmerOpacity('60'), 0.4, 'numeric string brightness');
    assertClose(calculateDimmerOpacity('0.4', false), 0.4, 'numeric string opacity');

    // null and empty string coerce to 0 via Number()
    assertClose(calculateDimmerOpacity(null), 0.8, 'null coerces to 0 (brightness)');
    assertClose(calculateDimmerOpacity(''), 0.8, 'empty string coerces to 0 (brightness)');
    assertClose(calculateDimmerOpacity(null, false), 0.0, 'null coerces to 0 (opacity)');
    assertClose(calculateDimmerOpacity('', false), 0.0, 'empty string coerces to 0 (opacity)');
  });

  await t.test('result is always clamped within [0.0, 0.8]', () => {
    const inputs = [
      -Infinity,
      -1000,
      -1,
      -0.1,
      0,
      0.01,
      0.2,
      0.5,
      0.99,
      1,
      1.01,
      10,
      20,
      50,
      80,
      100,
      200,
      Infinity,
      NaN,
      null,
      undefined,
      '',
      'abc',
      '42',
    ];

    for (const input of inputs) {
      for (const isBrightness of [true, false]) {
        const result = calculateDimmerOpacity(input, isBrightness);
        assert.ok(
          Number.isFinite(result) && result >= 0.0 && result <= 0.8,
          `out of range for input=${String(input)}, isBrightness=${isBrightness}: got ${result}`
        );
      }
    }
  });
});
