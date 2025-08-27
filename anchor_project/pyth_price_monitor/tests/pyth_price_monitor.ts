import * as anchor from "@coral-xyz/anchor";
import { Program } from "@coral-xyz/anchor";
import { PythPriceMonitor } from "../target/types/pyth_price_monitor";
import { PublicKey, Keypair, SystemProgram } from "@solana/web3.js";
import { assert } from "chai";

describe("pyth-price-monitor", () => {
  const provider = anchor.AnchorProvider.env();
  anchor.setProvider(provider);

  const program = anchor.workspace.PythPriceMonitor as Program<PythPriceMonitor>;
  
  // Test accounts
  const owner = Keypair.generate();
  const monitorKeypair = Keypair.generate();
  
  // Test data
  const testAssetSymbol = "SOL/USD";
  const highThreshold = 100.0;
  const lowThreshold = 50.0;

  before(async () => {
    // Request airdrop for testing
    const signature = await provider.connection.requestAirdrop(owner.publicKey, 2 * anchor.web3.LAMPORTS_PER_SOL);
    await provider.connection.confirmTransaction(signature);
  });

  describe("Initialize Monitor", () => {
    it("Should initialize a new price monitor successfully", async () => {
      const [monitorPda] = PublicKey.findProgramAddressSync(
        [
          Buffer.from("price_monitor"),
          owner.publicKey.toBuffer(),
          Buffer.from(testAssetSymbol)
        ],
        program.programId
      );

      try {
        const tx = await program.methods
          .initializeMonitor(
            testAssetSymbol,
            highThreshold,
            lowThreshold
          )
          .accounts({
            monitor: monitorPda,
            owner: owner.publicKey,
            systemProgram: SystemProgram.programId,
          })
          .signers([owner])
          .rpc();

        console.log("Initialize transaction signature:", tx);

        // Fetch the created monitor account
        const monitorAccount = await program.account.priceMonitor.fetch(monitorPda);
        
        // Verify the account data
        assert.equal(monitorAccount.owner.toString(), owner.publicKey.toString());
        assert.equal(monitorAccount.assetSymbol, testAssetSymbol);
        assert.equal(monitorAccount.alertThresholdHigh, Math.floor(highThreshold * 100));
        assert.equal(monitorAccount.alertThresholdLow, Math.floor(lowThreshold * 100));
        assert.isTrue(monitorAccount.isActive);
        assert.isAbove(monitorAccount.createdAt.toNumber(), 0);
        assert.equal(monitorAccount.currentPrice, 0);
        assert.equal(monitorAccount.totalAlerts, 0);

        console.log("✅ Monitor initialized successfully");
      } catch (error) {
        console.error("❌ Failed to initialize monitor:", error);
        throw error;
      }
    });

    it("Should fail to initialize monitor with invalid owner", async () => {
      const invalidOwner = Keypair.generate();
      const [monitorPda] = PublicKey.findProgramAddressSync(
        [
          Buffer.from("price_monitor"),
          invalidOwner.publicKey.toBuffer(),
          Buffer.from(testAssetSymbol)
        ],
        program.programId
      );

      try {
        await program.methods
          .initializeMonitor(
            testAssetSymbol,
            highThreshold,
            lowThreshold
          )
          .accounts({
            monitor: monitorPda,
            owner: invalidOwner.publicKey,
            systemProgram: SystemProgram.programId,
          })
          .signers([invalidOwner])
          .rpc();

        assert.fail("Should have failed with insufficient funds");
      } catch (error) {
        console.log("✅ Correctly failed to initialize with invalid owner");
        assert.include(error.message, "insufficient funds");
      }
    });
  });

  describe("Set Alert Thresholds", () => {
    it("Should update alert thresholds successfully", async () => {
      const [monitorPda] = PublicKey.findProgramAddressSync(
        [
          Buffer.from("price_monitor"),
          owner.publicKey.toBuffer(),
          Buffer.from(testAssetSymbol)
        ],
        program.programId
      );

      const newHighThreshold = 150.0;
      const newLowThreshold = 25.0;

      try {
        const tx = await program.methods
          .setAlertThresholds(
            newHighThreshold,
            newLowThreshold
          )
          .accounts({
            monitor: monitorPda,
            owner: owner.publicKey,
          })
          .signers([owner])
          .rpc();

        console.log("Set thresholds transaction signature:", tx);

        // Fetch the updated monitor account
        const monitorAccount = await program.account.priceMonitor.fetch(monitorPda);
        
        // Verify the thresholds were updated
        assert.equal(monitorAccount.alertThresholdHigh, Math.floor(newHighThreshold * 100));
        assert.equal(monitorAccount.alertThresholdLow, Math.floor(newLowThreshold * 100));

        console.log("✅ Alert thresholds updated successfully");
      } catch (error) {
        console.error("❌ Failed to update thresholds:", error);
        throw error;
      }
    });

    it("Should fail to update thresholds with unauthorized user", async () => {
      const [monitorPda] = PublicKey.findProgramAddressSync(
        [
          Buffer.from("price_monitor"),
          owner.publicKey.toBuffer(),
          Buffer.from(testAssetSymbol)
        ],
        program.programId
      );

      const unauthorizedUser = Keypair.generate();

      try {
        await program.methods
          .setAlertThresholds(
            200.0,
            10.0
          )
          .accounts({
            monitor: monitorPda,
            owner: unauthorizedUser.publicKey,
          })
          .signers([unauthorizedUser])
          .rpc();

        assert.fail("Should have failed with unauthorized user");
      } catch (error) {
        console.log("✅ Correctly failed to update thresholds with unauthorized user");
        assert.include(error.message, "Unauthorized");
      }
    });
  });

  describe("Toggle Monitor", () => {
    it("Should toggle monitor status successfully", async () => {
      const [monitorPda] = PublicKey.findProgramAddressSync(
        [
          Buffer.from("price_monitor"),
          owner.publicKey.toBuffer(),
          Buffer.from(testAssetSymbol)
        ],
        program.programId
      );

      // Get initial status
      const initialAccount = await program.account.priceMonitor.fetch(monitorPda);
      const initialStatus = initialAccount.isActive;

      try {
        const tx = await program.methods
          .toggleMonitor()
          .accounts({
            monitor: monitorPda,
            owner: owner.publicKey,
          })
          .signers([owner])
          .rpc();

        console.log("Toggle monitor transaction signature:", tx);

        // Fetch the updated monitor account
        const updatedAccount = await program.account.priceMonitor.fetch(monitorPda);
        
        // Verify the status was toggled
        assert.equal(updatedAccount.isActive, !initialStatus);

        console.log("✅ Monitor status toggled successfully");
      } catch (error) {
        console.error("❌ Failed to toggle monitor:", error);
        throw error;
      }
    });

    it("Should fail to toggle monitor with unauthorized user", async () => {
      const [monitorPda] = PublicKey.findProgramAddressSync(
        [
          Buffer.from("price_monitor"),
          owner.publicKey.toBuffer(),
          Buffer.from(testAssetSymbol)
        ],
        program.programId
      );

      const unauthorizedUser = Keypair.generate();

      try {
        await program.methods
          .toggleMonitor()
          .accounts({
            monitor: monitorPda,
            owner: unauthorizedUser.publicKey,
          })
          .signers([unauthorizedUser])
          .rpc();

        assert.fail("Should have failed with unauthorized user");
      } catch (error) {
        console.log("✅ Correctly failed to toggle monitor with unauthorized user");
        assert.include(error.message, "Unauthorized");
      }
    });
  });

  describe("Get Price Data", () => {
    it("Should retrieve price data successfully", async () => {
      const [monitorPda] = PublicKey.findProgramAddressSync(
        [
          Buffer.from("price_monitor"),
          owner.publicKey.toBuffer(),
          Buffer.from(testAssetSymbol)
        ],
        program.programId
      );

      try {
        const tx = await program.methods
          .getPriceData()
          .accounts({
            monitor: monitorPda,
            owner: owner.publicKey,
          })
          .signers([owner])
          .rpc();

        console.log("Get price data transaction signature:", tx);
        console.log("✅ Price data retrieved successfully");
      } catch (error) {
        console.error("❌ Failed to get price data:", error);
        throw error;
      }
    });
  });

  describe("Error Handling", () => {
    it("Should handle non-existent monitor gracefully", async () => {
      const nonExistentMonitor = Keypair.generate();

      try {
        await program.methods
          .getPriceData()
          .accounts({
            monitor: nonExistentMonitor.publicKey,
            owner: owner.publicKey,
          })
          .signers([owner])
          .rpc();

        assert.fail("Should have failed with non-existent monitor");
      } catch (error) {
        console.log("✅ Correctly failed to access non-existent monitor");
        assert.include(error.message, "Account does not exist");
      }
    });
  });
});
