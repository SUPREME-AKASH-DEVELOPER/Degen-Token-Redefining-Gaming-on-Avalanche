# A game token on Avalanche

An ERC-20 token for a talent show game. Players earn tokens and swap them for things to perform with. Each swap burns the price, so spent tokens are gone for good.

| Item | Price |
| --- | --- |
| Yo-yo | 10 |
| Bottle | 20 |
| Balls | 30 |
| Puppet | 40 |

## What it can do

- **Mint.** Only the owner can create tokens.
- **Swap.** `redeemItem` burns the price and adds the item to the player's collection. Without enough tokens, nothing changes.
- **Send, burn and check.** Anyone can move or burn their own tokens and look up a balance.

## Try it

```sh
npm install
npm test
```

Five tests cover the rules above, on your own machine, with no wallet.

To put it on Avalanche's Fuji test network, add `PRIVATE_KEY` to a `.env` file and use the `fuji` network in `hardhat.config.js`. Use a key that holds no real money. You can also paste the contract into [Remix](https://remix.ethereum.org).

## Worth knowing

- The course calls this challenge "Degen Token". In the code the token is named Talent Show, with the symbol MST.
- Prices are counted in the token's smallest unit, not whole tokens. With 18 decimals, 10 units is a tiny fraction of one token. A real game would multiply the prices by `10 ** decimals()`.

Made for the Metacrafters Avalanche course.
