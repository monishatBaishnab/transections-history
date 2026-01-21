/* eslint-disable @typescript-eslint/no-unsafe-assignment */
const HORIZON_URL = "https://horizon.stellar.org";

export async function fetchStellarTransactionOperations(
  pubKey: string,
  page?: number,
  limit?: number,
) {
  try {
    console.log({ pubKey, page, limit });
    // Fetch transactions for the account using Horizon API
    const response = await fetch(
      `${HORIZON_URL}/accounts/${pubKey}/transactions?limit=${limit ?? 10}&page=${page ?? 1}&order=desc`,
    );

    if (!response.ok) {
      throw new Error(`Failed to fetch transactions: ${response.statusText}`);
    }

    const data = await response.json();
    
    const transactions = data._embedded.records.map((transaction: any) => {
      console.log(transaction);
      return {
        id: transaction.id,
        hash: transaction.hash,
        timestamp: transaction.created_at,
        sourceAccount: transaction.source_account,
        operationCount: transaction.operation_count,
        successful: transaction.successful,
        ledger: transaction.ledger,
        memo: transaction.memo || undefined,
        memoType: transaction.memo_type,
        feeCharged: transaction.fee_charged,
      };
    });

    return transactions;
  } catch (error) {
    console.error("Error fetching Stellar transactions:", error);
    throw new Error("Failed to fetch transactions from Stellar network");
  }
}
export async function fetchStellarTransactionById(id: string) {
  try {
    console.log(`${HORIZON_URL}/transactions/${id}/operations`);
    // Fetch transactions for the account using Horizon API
    const response = await fetch(
      `${HORIZON_URL}/transactions/${id}/operations`,
    );

    if (!response.ok) {
      throw new Error(`Failed to fetch transactions: ${response.statusText}`);
    }

    const data = await response.json();

    const operations = data._embedded.records.map((operation: any) => ({
      id: operation,
      paging_token: operation.paging_token,
      transaction_successful: operation.transaction_successful,
      source_account: operation.source_account,
      type: operation.type,
      type_i: operation.type_i,
      created_at: operation.created_at,
      transaction_hash: operation.transaction_hash,
      asset_type: operation.asset_type,
      from: operation.from,
      to: operation.to,
      amount: operation.amount,
    }));

    return operations;
  } catch (error) {
    console.error("Error fetching Stellar transactions:", error);
    throw new Error("Failed to fetch transactions from Stellar network");
  }
}

export async function fetchAcc(pubkey: string) {
  try {
    const response = await fetch(`${HORIZON_URL}/accounts/${pubkey}`);

    if (!response.ok) {
      throw new Error(`Failed to fetch account: ${response.statusText}`);
    }

    const accountData = await response.json();

    // Extract native XLM balance
    const xlmBalance = accountData.balances.find(
      (balance: any) => balance.asset_type === "native",
    );

    return {
      id: accountData.id,
      sequence: accountData.sequence,
      balance: xlmBalance?.balance || "0",
      balances: accountData.balances,
      subentryCount: accountData.subentry_count,
      numSponsoring: accountData.num_sponsoring,
      numSponsored: accountData.num_sponsored,
    };
  } catch (error) {
    console.error("Error fetching Stellar account:", error);
    throw new Error("Failed to fetch account from Stellar network");
  }
}
