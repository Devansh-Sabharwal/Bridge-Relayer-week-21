import dotenv from "dotenv";
import { JsonRpcProvider, Wallet } from "ethers";

dotenv.config();

export const RPC_URL = process.env.ETH_RPC_URL!;
export const BASE_RPC_URL = process.env.BASE_RPC_URL!;
export const PRIVATE_KEY = process.env.PRIVATE_KEY!;
export const SECONDARY_PRIVATE_KEY = process.env.SECONDARY_PRIVATE_KEY!;

export const provider = new JsonRpcProvider(RPC_URL);
export const baseProvider = new JsonRpcProvider(BASE_RPC_URL);

export function getWallet() {
  return new Wallet(PRIVATE_KEY, provider);
}
export function getBaseWallet() {
  return new Wallet(PRIVATE_KEY, baseProvider);
}
export function getSecondaryWallet() {
  return new Wallet(SECONDARY_PRIVATE_KEY, provider);
}
