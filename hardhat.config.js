require("@nomicfoundation/hardhat-ethers");
require("@nomicfoundation/hardhat-chai-matchers");
require("dotenv").config();

// The key stays in .env, which git ignores. Without one, everything still runs on the local test chain.
const accounts = process.env.PRIVATE_KEY ? [process.env.PRIVATE_KEY] : [];

module.exports = {
  solidity: "0.8.24",
  networks: {
    fuji: { url: "https://api.avax-test.network/ext/bc/C/rpc", chainId: 43113, accounts },
  },
};
