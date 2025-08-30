const { ethers } = require("ethers");
const { contract } = require("./config");

async function startSession(unitPrice, deposit) {
    const tx = await contract.StartSession(unitPrice, { value: deposit });

    console.log("Transaccion", tx); // PRUEBA

    await tx.wait();
    return tx.hash;
}

async function sessionInfo() {
    const sessionData = await contract.getSessionInfo();

    const [
        user,
        deposit,
        unitPrice,
        unitsConsumed,
        totalCost,
        availableRefund,
        isActive,
        startTime
    ] = sessionData;

    // Ajustar hora Argentina (UTC-3)
    const startTimeMinus3h = Number(startTime) - 10800;
    const isoString = new Date(startTimeMinus3h * 1000).toISOString();

    return {
        user,
        deposit: ethers.formatEther(deposit).toString(),
        unitPrice: ethers.formatEther(unitPrice).toString(),
        unitsConsumed: unitsConsumed.toString(),
        totalCost: ethers.formatEther(totalCost).toString(),
        availableRefund: ethers.formatEther(availableRefund).toString(),
        isActive,
        startTime: isoString
    };
}

async function globalStats() {
  const statsData = await contract.getStats();

  const [totalSessions, totalEarnings, contractBalance] = statsData;

  return {
    totalSessions: totalSessions.toString(),
    totalEarnings: ethers.formatEther(totalEarnings).toString(),
    contractBalance: ethers.formatEther(contractBalance).toString()
  };
}

module.exports = { startSession, sessionInfo, globalStats};