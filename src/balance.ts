import type { Transaction } from '../generated/prisma/client.js';

type Payment = Pick<Transaction, 'id' | 'amount' | 'status' | 'parentId'>;

function sumCents(payments: Payment[]) {
  return payments.reduce(
    (sum, { amount }) => sum + Math.round(amount * 100),
    0,
  );
}

function completedTotal(payments: Payment[]) {
  return sumCents(payments.filter(({ status }) => status === 'COMPLETED'));
}

export function calculateBalance(incoming: Payment[], outgoing: Payment[]) {
  const balance = completedTotal(incoming) - completedTotal(outgoing);
  const closedHolds = new Set(
    outgoing
      .filter((payment) => payment.status !== 'HELD')
      .map((payment) => payment.parentId),
  );

  const holds = outgoing.filter(
    ({ id, status }) => status === 'HELD' && !closedHolds.has(id),
  );

  return {
    balance: balance / 100,
    available: (balance - sumCents(holds)) / 100,
  };
}
