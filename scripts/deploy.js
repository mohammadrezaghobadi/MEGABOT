const hre = require("hardhat");

async function main() {
  const GPTMembership = await hre.ethers.getContractFactory("GPTMembership");
  const gptMembership = await GPTMembership.deploy("GPTMembership", "GPT");

  await gptMembership.deployed();

  console.log("GPTMembership deployed to:", gptMembership.address);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
