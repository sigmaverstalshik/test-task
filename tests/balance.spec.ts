import assert from 'node:assert/strict';
import test from 'node:test';
import { calculateBalance } from '../src/balance.ts';

test('an empty account has no funds', () => {
  assert.deepEqual(calculateBalance([], []), { balance: 0, available: 0 });
});

test('only completed payments change the balance', () => {
  const result = calculateBalance(
    [
      { id: 1, amount: 0.1, status: 'COMPLETED', parentId: null },
      { id: 2, amount: 0.2, status: 'COMPLETED', parentId: null },
      { id: 3, amount: 50, status: 'HELD', parentId: null },
    ],
    [{ id: 4, amount: 30, status: 'FAILED', parentId: null }],
  );

  assert.deepEqual(result, { balance: 0.3, available: 0.3 });
});

test('a completed or failed payment releases its original hold', () => {
  const result = calculateBalance(
    [{ id: 1, amount: 100, status: 'COMPLETED', parentId: null }],
    [
      { id: 2, amount: 80, status: 'HELD', parentId: null },
      { id: 3, amount: 64.5, status: 'COMPLETED', parentId: 2 },
      { id: 4, amount: 25, status: 'HELD', parentId: null },
      { id: 5, amount: 25, status: 'FAILED', parentId: 4 },
      { id: 6, amount: 10, status: 'HELD', parentId: null },
    ],
  );

  assert.deepEqual(result, { balance: 35.5, available: 25.5 });
});
