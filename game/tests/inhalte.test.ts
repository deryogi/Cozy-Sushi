import { expect, test } from 'vitest';
import { pruefeInhalte } from '../tools/inhalte-lesen.ts';

test('alle Datendateien entsprechen ihrem Schema und verweisen nur auf Vorhandenes', () => {
  expect(pruefeInhalte().fehler).toEqual([]);
});
