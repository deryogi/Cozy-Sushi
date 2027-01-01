import { expectTypeOf, test } from 'vitest';
import type { Ereignis } from '../schema/index.ts';

test('durchgangFertig nennt die Blüten', () => {
  // Geprüft von "typen", nicht zur Laufzeit.
  expectTypeOf<Extract<Ereignis, { art: 'durchgangFertig' }>['blueten']>().toEqualTypeOf<number>();
});
