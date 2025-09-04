require("dotenv").config();
const { ethers } = require("ethers");

// ENV variables
const API_URL = process.env.API_URL;
const PRIVATE_KEY = process.env.PRIVATE_KEY;
const CONTRACT_ADDRESS = process.env.CONTRACT_ADDRESS;

// ABI du contrat
const contract = require("../artifacts/contracts/TransactionValidatotr.sol/TransactionValidator.json");

// Provider
const provider = new ethers.providers.JsonRpcProvider(API_URL);

// Signer (doit être le propriétaire)
const signer = new ethers.Wallet(PRIVATE_KEY, provider);

// Contrat
const transactionValidatorContract = new ethers.Contract(CONTRACT_ADDRESS, contract.abi, signer);

async function main() {
    // Vérifier le solde du contrat avant retrait
    const balanceBefore = await transactionValidatorContract.balance();
    console.log("Solde du contrat avant retrait : " + ethers.utils.formatEther(balanceBefore) + " ETH");

    // Appel de la fonction withdraw
    const tx = await transactionValidatorContract.withdraw();
    console.log("Retrait en cours...");

    const receipt = await tx.wait();
    console.log("Retrait confirmé dans le bloc : " + receipt.blockNumber);

    // Vérifier le solde après retrait
    const balanceAfter = await transactionValidatorContract.balance();
    console.log("Solde du contrat après retrait : " + ethers.utils.formatEther(balanceAfter) + " ETH");
}

main()
    .then(() => process.exit(0))
    .catch((error) => {
        console.error("Erreur :", error);
        process.exit(1);
    });
