/**
 * Deletes scheduled transactions and confirms YNAB saved the deletion
 */

import { McpError, ErrorCode } from "@modelcontextprotocol/sdk/types.js";

/**
 * YNAB can answer a delete with `deleted: true` and keep the scheduled transaction.
 * Saving it with its current values makes the next delete take effect.
 */
export async function deleteScheduledTransaction(client, budgetId, scheduledTransactionId) {
  const firstDeletion = await client.deleteScheduledTransaction(budgetId, scheduledTransactionId);
  const survivor = await findScheduledTransaction(client, budgetId, scheduledTransactionId);
  if (!survivor) {
    return firstDeletion;
  }

  await client.updateScheduledTransaction(budgetId, scheduledTransactionId, toSaveRequest(survivor));
  const secondDeletion = await client.deleteScheduledTransaction(budgetId, scheduledTransactionId);
  if (await findScheduledTransaction(client, budgetId, scheduledTransactionId)) {
    throw new McpError(
      ErrorCode.InternalError,
      `YNAB accepted the delete for scheduled transaction ${scheduledTransactionId}, but it still exists. Delete it in the YNAB app.`
    );
  }
  return secondDeletion;
}

async function findScheduledTransaction(client, budgetId, scheduledTransactionId) {
  const { scheduled_transactions: scheduledTransactions } =
    await client.getScheduledTransactions(budgetId);
  return scheduledTransactions.find(
    ({ id, deleted }) => id === scheduledTransactionId && !deleted
  );
}

function toSaveRequest(scheduledTransaction) {
  return {
    account_id: scheduledTransaction.account_id,
    date: scheduledTransaction.date_next,
    amount: scheduledTransaction.amount,
    frequency: scheduledTransaction.frequency,
    payee_id: scheduledTransaction.payee_id,
    category_id: scheduledTransaction.category_id,
    memo: scheduledTransaction.memo,
    flag_color: scheduledTransaction.flag_color
  };
}
