async function main() {
  const TransactionValidator = await ethers.getContractFactory("TransactionValidator");

  // Déploiement du contrat
  const validator = await TransactionValidator.deploy();
  await validator.deployed(); // Attendre que le déploiement soit terminé

  console.log("Contrat déployé à l'adresse :", validator.address);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
