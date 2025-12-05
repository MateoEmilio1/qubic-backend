import { QX_API_BASE, QX_ASSETS, QxAssetKey } from "../config/qubic";
import { getJson, HttpError } from "../lib/httpClient";

export type QxOrder = {
  entityId: string;
  price: string;
  numberOfShares: string;
};

export type QxOrderBook = {
  asset: QxAssetKey;
  asks: QxOrder[];
  bids: QxOrder[];
};

type QxOrdersResponse =
  | { orders: QxOrder[] }
  | { code: number; message: string; details?: any[] };

async function fetchOrders(
  kind: "ask" | "bid",
  asset: QxAssetKey
): Promise<QxOrder[]> {
  const { assetName, issuerId } = QX_ASSETS[asset];

  const suffix = kind === "ask" ? "getAssetAskOrders" : "getAssetBidOrders";

  const url = `${QX_API_BASE}/${suffix}?assetName=${assetName}&issuerId=${issuerId}`;

  try {
    const data = await getJson<QxOrdersResponse>(url);

    if ("orders" in data) return data.orders;

    // Caso típico que viste: { code: 5, message: "Not Found" }
    if ("code" in data && data.code === 5) {
      return [];
    }

    throw new Error(`Unexpected response from QX: ${JSON.stringify(data)}`);
  } catch (err) {
    if (err instanceof HttpError && err.status === 404) {
      return [];
    }
    throw err;
  }
}

export async function getOrderBook(asset: QxAssetKey): Promise<QxOrderBook> {
  const [asks, bids] = await Promise.all([
    fetchOrders("ask", asset),
    fetchOrders("bid", asset),
  ]);

  return { asset, asks, bids };
}
