import { QUBIC_RPC_BASE } from "../config/qubic";
import { getJson } from "../lib/httpClient";

export type NetworkStatus = {
  lastProcessedTick: {
    tickNumber: number;
    epoch: number;
  };
  // Si después querés mapear el resto, se agrega
};

export async function getNetworkStatus(): Promise<NetworkStatus> {
  const url = `${QUBIC_RPC_BASE}/v1/status`;
  return getJson<NetworkStatus>(url);
}

export type TickTransactionsResponse = {
  transactions: {
    transaction: {
      sourceId: string;
      destId: string;
      amount: string;
      tickNumber: number;
      inputType: number;
      inputSize: number;
      inputHex: string;
      signatureHex: string;
      txId: string;
    };
    timestamp: string;
    moneyFlew: boolean;
  }[];
};

export async function getTickTransactions(
  tickNumber: number
): Promise<TickTransactionsResponse> {
  const url = `${QUBIC_RPC_BASE}/v2/ticks/${tickNumber}/transactions`;
  return getJson<TickTransactionsResponse>(url);
}
