import { PinataSDK } from "pinata";

let pinataClient: PinataSDK | null = null;

export function getPinata(): PinataSDK | null {
  const jwt = process.env.PINATA_JWT;
  const gateway = process.env.PINATA_GATEWAY;
  if (!jwt || jwt.startsWith("your_")) return null;
  if (!pinataClient) {
    pinataClient = new PinataSDK({
      pinataJwt: jwt,
      pinataGateway: gateway || "",
    });
  }
  return pinataClient;
}

export function getPinataGatewayUrl(): string | null {
  const gateway = process.env.PINATA_GATEWAY;
  if (!gateway) return null;
  // Ensure it has protocol
  if (gateway.startsWith("http")) return gateway;
  return `https://${gateway}`;
}

export interface DebateMetadata {
  slug: string;
  name: string;
  description: string;
  icon: string;
  items: Array<{ name: string; description: string; strengths: string[] }>;
  creator: string;
  createdAt: string;
  platform: "doubles";
  version: 1;
}

// Upload debate content to IPFS — returns CID or null
export async function pinDebateToIPFS(
  metadata: DebateMetadata
): Promise<string | null> {
  const pinata = getPinata();
  if (!pinata) return null;

  try {
    const result = await pinata.upload.public
      .json(metadata)
      .name(`doubles-debate-${metadata.slug}`)
      .keyvalues({ slug: metadata.slug, platform: "doubles" });
    return result.cid;
  } catch (error) {
    console.error("Pinata pinning failed:", error);
    return null;
  }
}

// Fetch debate content from IPFS gateway by CID
export async function fetchDebateFromIPFS(
  cid: string
): Promise<DebateMetadata | null> {
  const gatewayUrl = getPinataGatewayUrl();
  if (!gatewayUrl) return null;

  try {
    const res = await fetch(`${gatewayUrl}/ipfs/${cid}`, {
      next: { revalidate: 300 }, // cache for 5 minutes
    });
    if (!res.ok) return null;
    const data = await res.json();
    return data as DebateMetadata;
  } catch (error) {
    console.error("Pinata gateway fetch failed:", error);
    return null;
  }
}
