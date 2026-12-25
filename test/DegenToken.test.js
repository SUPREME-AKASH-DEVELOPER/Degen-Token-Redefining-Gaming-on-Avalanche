const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("TalentShowToken", () => {
  let token, owner, player, other;
  beforeEach(async () => {
    [owner, player, other] = await ethers.getSigners();
    token = await ethers.deployContract("TalentShowToken");
    await token.mintTokens(player.address, 50);
  });

  it("lets only the owner mint", async () => {
    await expect(token.connect(player).mintTokens(player.address, 1)).to.be.revertedWithCustomError(token, "OwnableUnauthorizedAccount");
    expect(await token.checkBalance(player.address)).to.equal(50);
  });

  it("swaps tokens for an item and burns the price", async () => {
    await token.connect(player).redeemItem(1); // bottle, 20
    expect((await token.playerItems(player.address)).bottle).to.equal(1);
    expect(await token.balanceOf(player.address)).to.equal(30);
    expect(await token.totalSupply()).to.equal(30);
  });

  it("gives nothing when the price is too high", async () => {
    await token.connect(player).redeemItem(2); // balls, 30
    await expect(token.connect(player).redeemItem(3)).to.be.revertedWith("Insufficient balance"); // puppet, 40
    expect((await token.playerItems(player.address)).Puppet).to.equal(0);
  });

  it("refuses an item that isn't on the list", async () => {
    await expect(owner.sendTransaction({ to: await token.getAddress(), data: token.interface.getFunction("redeemItem").selector + "4".padStart(64, "0") })).to.be.reverted;
  });

  it("transfers and burns", async () => {
    await token.connect(player).transferTokens(other.address, 15);
    await token.connect(other).burnTokens(5);
    expect(await token.balanceOf(other.address)).to.equal(10);
  });
});
