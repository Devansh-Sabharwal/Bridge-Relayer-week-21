import { Contract } from "ethers";
//@ts-ignore
import { ETHBridgeABI, shinuABI } from "./abi.ts";
//@ts-ignore
import { getWallet } from "./config.ts";

const wallet = getWallet();

export const SHINU_CONTRACT = new Contract(
  "0x176c0105727AC6d9Cce47349D1ebCcC0a32dCEf7",
  shinuABI,
  wallet
);

export const BridgeETH_CONTRACT = new Contract(
  "0x714c6Bae586747eb912B5bF7927BDD1E75340E10",
  ETHBridgeABI,
  wallet
);
