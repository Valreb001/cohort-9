import { expect } from "chai";
import { network } from "hardhat";

const { ethers } = await network.create();

describe("FactoryEscrow Contract", function () {
  let escrow: any;
  let buyer: any;
  let seller: any;
  const amount = ethers.parseEther("1.0");

  beforeEach(async function () {
    escrow = await ethers.deployContract("FactoryEscrow");
    [, buyer, seller] = await ethers.getSigners();
  });



  describe("Creating an order", function () {
    it("Should create an order with Pending status", async function () {
      await escrow.connect(buyer).createOrder(seller.address, amount);

      const order = await escrow.orders(1);
      expect(order.buyer).to.equal(buyer.address);
      expect(order.seller).to.equal(seller.address);
      expect(order.amount).to.equal(amount);
      expect(order.status).to.equal(1); // Pending
    });

    it("Should revert when seller address is zero", async function () {
      await expect(
        escrow.connect(buyer).createOrder(ethers.ZeroAddress, amount)
      ).to.be.revertedWith("Invalid seller address");
    });

    it("Should revert when amount is zero", async function () {
      await expect(
        escrow.connect(buyer).createOrder(seller.address, 0)
      ).to.be.revertedWith("Amount must be greater than zero");
    });
  });



  describe("Funding an order", function () {
    beforeEach(async function () {
      await escrow.connect(buyer).createOrder(seller.address, amount);
    });

    it("Should fund the order and set status to Funded", async function () {
      await escrow.connect(buyer).fundOrder(1, { value: amount });

      expect(await escrow.getStatus(1)).to.equal(2); // Funded
    });

    it("Should revert when funded by someone other than the buyer", async function () {
      await expect(
        escrow.connect(seller).fundOrder(1, { value: amount })
      ).to.be.revertedWith("Only the buyer can fund this order");
    });

    it("Should revert when the wrong amount is sent", async function () {
      await expect(
        escrow.connect(buyer).fundOrder(1, { value: amount - 1n })
      ).to.be.revertedWith("Incorrect ETH sent");
    });
  });



  describe("Redeeming an order", function () {
    beforeEach(async function () {
      await escrow.connect(buyer).createOrder(seller.address, amount);
      await escrow.connect(buyer).fundOrder(1, { value: amount });
    });

    it("Should release funds to the seller and set status to Completed", async function () {
      await expect(
        escrow.connect(buyer).redeemOrder(1)
      ).to.changeEtherBalance(ethers, seller, amount);

      expect(await escrow.getStatus(1)).to.equal(3); // Completed
    });

    it("Should revert when redeemed by someone other than the buyer", async function () {
      await expect(
        escrow.connect(seller).redeemOrder(1)
      ).to.be.revertedWith("Only the buyer can release funds");
    });
  });

  describe ("Refunding an order",  function(){
    beforeEach (async function () {
      await escrow.connect(buyer).createOrder(seller.address, amount);
      await escrow.connect(buyer).fundOrder(1, { value: amount });
    });

    it("Should refund funds to the buyer and set status to Refunded", async function () {
      await expect(
        escrow.connect(seller).refundOrder(1)
      ).to.changeEtherBalance(ethers, buyer, amount);

      expect(await escrow.getStatus(1)).to.equal(4); // Refunded
    });

    it("Should revert when refunded by someone other than the seller", async function () {
      await expect(
        escrow.connect(buyer).refundOrder(1)
      ).to.be.revertedWith("Only the seller can refund funds");
    });
  })
});
