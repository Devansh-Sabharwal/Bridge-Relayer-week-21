import dotenv from "dotenv";
dotenv.config();

import {
  Contract,
  JsonRpcProvider,
  Wallet,
  ethers,
  id,
  parseUnits,
} from "ethers";
//@ts-ignore
import { abi, ETHBridgeABI, shinuABI } from "./abi.ts";

//@ts-ignore
import {
  getWallet,
  getSecondaryWallet,
  provider,
  getBaseWallet,
  baseProvider,
} from "./config.ts";

//@ts-ignore
import { BridgeETH_CONTRACT, SHINU_CONTRACT } from "./contracts.ts";

const TOKEN = "0xD1eE253cb99948858a02552aD1c1731B6b81ae7c";

const CONTRACT_ADDRESS = "0x92D85d53244b63a602af5b8fA2Ebd4134d380E6f";

async function pollBlock(blockNumber: number) {
  console.log("before logs");
  console.log(blockNumber);
  const logs = await provider.getLogs({
    address: "0x714c6Bae586747eb912B5bF7927BDD1E75340E10",
    fromBlock: blockNumber,
    toBlock: blockNumber,
    topics: [id("Deposit(address,uint256)")],
  });
  console.log(logs);

  logs.forEach(async (log) => {
    const from = "0x" + log.topics[1].slice(26);

    // log.data is a hex string like: 0x0000...7a80000
    const amountHex = log.data;

    // Convert hex -> bigint
    const amount = BigInt(amountHex);

    console.log("from:", from);
    console.log("amount (raw):", amount);
    console.log("amount (formatted):", ethers.formatUnits(amount, 18));

    await sendTxn(from, amount);
  });
}

async function sendTxn(from: string, amount: bigint) {
  const wallet = getBaseWallet();
  const contract = new Contract(CONTRACT_ADDRESS, abi, wallet);
  const tx = await contract.depositOppositeChain!(from, amount);
  console.log("WSHINU minting called");
  await contract.mint!(TOKEN, from, amount);
  tx.wait();
  console.log(tx.hash);
}
async function mint() {
  const wallet = getWallet();
  const contract = new Contract(
    "0x176c0105727AC6d9Cce47349D1ebCcC0a32dCEf7",
    shinuABI,
    wallet
  );

  console.log("Sending mint transaction...");
  const amount = parseUnits("500", 18); // 500 * 10^18, as a BigInt
  const tx = await contract.mint!(
    "0x131A73B7BC5bd271872AeF3aA4EaEDc842243fe4",
    amount
  );

  console.log("✅ Transaction sent!");
  console.log("🧾 Tx hash:", tx.hash);

  const receipt = await tx.wait(); // Waits until confirmed
  console.log("✅ Mined in block:", receipt.blockNumber);
}

async function lock() {
  const amount = parseUnits("250", 18);

  console.log("locking ");
  const BC = new Contract(
    "0x714c6Bae586747eb912B5bF7927BDD1E75340E10",
    ETHBridgeABI,
    getSecondaryWallet()
  );
  const tx = await BC.deposit!(
    "0x176c0105727AC6d9Cce47349D1ebCcC0a32dCEf7",
    amount
  );
  console.log("✅ Transaction sent!");
  console.log("🧾 Tx hash:", tx.hash);

  const receipt = await tx.wait(); // Waits until confirmed
  console.log("✅ Mined in block:", receipt.blockNumber);

  console.log("polling called");
  await pollBlock(receipt.blockNumber);
  console.log("polling done");
}
async function checkAllowance() {
  const allowance = await SHINU_CONTRACT.allowance!(
    "0x131A73B7BC5bd271872AeF3aA4EaEDc842243fe4", // owner
    "0x714c6Bae586747eb912B5bF7927BDD1E75340E10" // spender (bridge)
  );

  console.log("Allowance (raw):", allowance.toString());
  console.log("Allowance (formatted):", ethers.formatUnits(allowance, 18));
}
// async function transferOwnership() {
//   const contract = new Contract(
//     "0xD1eE253cb99948858a02552aD1c1731B6b81ae7c",
//     [
//       {
//         inputs: [
//           {
//             internalType: "address",
//             name: "newOwner",
//             type: "address",
//           },
//         ],
//         name: "transferOwnership",
//         outputs: [],
//         stateMutability: "nonpayable",
//         type: "function",
//       },
//     ],
//     getBaseWallet()
//   );
//   const tx = await contract.transferOwnership!(CONTRACT_ADDRESS);
//   console.log("✅ Transaction sent! Hash:", tx.hash);

//   const receipt = await tx.wait();
//   console.log("✅ Ownership transferred in block:", receipt.blockNumber);
// }
// checkAllowance();
// lock();
// transferOwnership();
9514078;
pollBlock(9514078);
