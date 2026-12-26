// Platform-owned: written by GoodBuild from the compiled contract. Don't edit by hand.
import type { Address } from "viem";

export const HumbleVotebd36Abi = [
  {
    "inputs": [],
    "stateMutability": "nonpayable",
    "type": "constructor"
  },
  {
    "inputs": [],
    "name": "ballot",
    "outputs": [
      {
        "internalType": "contract CampusBallot",
        "name": "",
        "type": "address"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  }
] as const;

/** Deployed addresses by chain id. Empty until you deploy. */
export const HumbleVotebd36Address: Partial<Record<number, Address>> = {
  "42220": "0x34b7d1eb936783dd408f46a482b71a265bc50aed"
};
