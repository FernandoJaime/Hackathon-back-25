const { ethers } = require("ethers");
const { startSession, sessionInfo, globalStats, report, deposit, closeSession, cancelSession, calculateCost, canConsumeUnits} = require("./contract-service");

const postSession = async (req, res) => {
  try {
    const { unitPrice, deposit } = req.body;

    if (!unitPrice || !deposit) {
      return res.status(400).json({ error: "Precio unitario y deposito son requeridos" });
    }

    if (deposit < 0.0001) {
      return res.status(400).json({ error: "El deposito maximo es de 0.0001 ETH" });
    }

    const depositInWei = ethers.parseEther(deposit.toString());
    const unitPriceInWei = ethers.parseEther(unitPrice.toString());
    
    const receipt = await startSession(unitPriceInWei, depositInWei);

    res.status(201).json({
      message: "Sesión iniciada correctamente",
      txHash: receipt
      // blockNumber: receipt.blockNumber
    });
    
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getSession = async (req, res) => {
  try {
    const session = await sessionInfo();
    res.status(200).json(session);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getGlobalStats = async (req, res) => {
  try {
    const stats = await globalStats();
    res.status(200).json(stats);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const postReportUsage = async (req, res) => {
  try {
    const { units } = req.body;

    if (!units) {
      return res.status(400).json({ error: "Se requiere units" });
    }

    const result = await report(units);

    res.status(201).json({
      message: "Consumo reportado correctamente",
      result
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const postAddDeposit = async (req, res) => {
  try {
    const { amount } = req.body;

    if (!amount) {
      return res.status(400).json({ error: "Se requiere un monto en ETH" });
    }

    const amountInWei = ethers.parseEther(amount.toString());
    const result = await deposit(amountInWei);

    res.status(201).json({
      message: "Depósito agregado correctamente",
      result
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const postClose = async (req, res) => {
  try {
    const result = await closeSession();

    res.status(201).json({
      message: "Sesión cerrada y fondos liquidados correctamente",
      result
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const postCancel = async (req, res) => {
  try {
    const result = await cancelSession();

    res.status(201).json({
      message: "Sesión cancelada y fondos devueltos correctamente",
      result
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getCalculateCost = async (req, res) => {
  try {
    const { units } = req.query; 

    if (!units) {
      return res.status(400).json({ error: "Se requieren units en la URL" });
    }

    const result = await calculateCost(units);

    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getCanConsumeUnits = async (req, res) => {
  try {
    const { units } = req.query; 

    if (!units) {
      return res.status(400).json({ error: "Se requieren units en la URL" });
    }

    const result = await canConsumeUnits(units);

    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { postSession, getSession, getGlobalStats, postReportUsage, postAddDeposit, postClose, postCancel, getCalculateCost, getCanConsumeUnits};