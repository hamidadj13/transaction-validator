const API_URL = process.env.API_URL;
const PRIVATE_KEY = process.env.PRIVATE_KEY;
const CONTRACT_ADDRESS = process.env.CONTRACT_ADDRESS;


// For Hardhat 
const contract = require("../artifacts/contracts/TransactionValidatotr.sol/TransactionValidator.json");

const ethers = require('ethers');

// Provider
const alchemyProvider = new ethers.providers.JsonRpcProvider(API_URL);

// Signer
const signer = new ethers.Wallet(PRIVATE_KEY, alchemyProvider);

// Contract
const transactionValidatorContract = new ethers.Contract(CONTRACT_ADDRESS, contract.abi, signer);

async function main() {
    // Balance avant la transaction
    const initialBalance = await transactionValidatorContract.balance();
    console.log("Balance avant transaction : " + ethers.utils.formatEther(initialBalance));

    // Appel de la fonction submit() avec 0.0002 ETH
    const tx = await transactionValidatorContract.submit({
        
        value: ethers.utils.parseEther("0.0002") 
    });

    console.log("Montant que je vais envoyer :", ethers.utils.parseEther("0.0002").toString());

    console.log("Transaction envoyée, en attente de confirmation...");
    
    // En attente du minage de la transaction
    const receipt = await tx.wait();

    // Vérification que la transaction a bien été minée
    console.log("Transaction confirmée dans le bloc : " + receipt.blockNumber);

    // Balance après la transaction
    const finalBalance = await transactionValidatorContract.balance();
    console.log("Balance après transaction : " + ethers.utils.formatEther(finalBalance));
}
main()
    .then(() => process.exit(0))
    .catch(error => {
        console.error(error);
        process.exit(1);
    });
