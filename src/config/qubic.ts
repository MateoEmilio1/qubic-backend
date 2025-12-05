export const QUBIC_RPC_BASE = "https://rpc.qubic.org";
export const QX_API_BASE = "https://api.qubic.org/v1/qx";

// Assets que nos interesan para empezar (CFB es el del desafío)
export const QX_ASSETS = {
  CFB: {
    assetName: "CFB",
    issuerId: "CFBMEMZOIDEXQAUXYYSZIURADQLAPWPMNJXQSNVQZAHYVOPYUKKJBJUCTVJL",
  },
  QWALLET: {
    assetName: "QWALLET",
    issuerId: "QWALLETSGQVAGBHUCVVXWZXMBKQBPQQSHRYKZGEJWFVNUFCEDDPRMKTAUVHA",
  },
  // Podés ir sumando más luego...
} as const;

export type QxAssetKey = keyof typeof QX_ASSETS;
