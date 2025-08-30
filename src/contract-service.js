const { ethers } = require("ethers");
const { contract, contractOracle } = require("./config");

async function startSession(unitPrice, deposit) {
  const tx = await contract.StartSession(unitPrice, { value: deposit });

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

async function report(units) {

  if (!units || units <= 0) {
    throw new Error("Las unidades deben ser mayores a 0");
  }

  // Ejecutar transacción
  const tx = await contractOracle.ReportUsage(units);
  //const tx = await contract.ReportUsage(units);
  const receipt = await tx.wait();
  return receipt.hash;

}

async function deposit(amount) {
  if (!amount || Number(amount) <= 0) {
    throw new Error("El monto debe ser mayor a 0");
  }

  // Ejecutar transacción
  const tx = await contract.addDeposit({ value: amount });
  const receipt = await tx.wait();
  return receipt.hash;
}

async function closeSession() {
  const tx = await contract.CloseSession();

  const receipt = await tx.wait();
  return receipt.hash;
}

async function cancelSession() {
  const tx = await contract.CancelSession();

  const receipt = await tx.wait();
  return receipt.hash;
}

async function calculateCost(units) {
  if (!units || units <= 0) {
    throw new Error("Las unidades deben ser mayores a 0");
  }

  // Llamada al contrato (view, no gasta gas)
  const cost = await contract.calculateCost(units);

  return {
    units: units.toString(),
    costWei: cost.toString(),               
    costEth: ethers.formatEther(cost)       
  };
}

async function canConsumeUnits(units) {
  if (!units || units <= 0) {
    throw new Error("Las unidades deben ser mayores a 0");
  }

  // Llamada al contrato
  const canConsume = await contract.canConsumeUnits(units);

  return {
    units: units.toString(),
    canConsume
  };
}

module.exports = { startSession, sessionInfo, globalStats, report, deposit, closeSession, cancelSession, calculateCost, canConsumeUnits };