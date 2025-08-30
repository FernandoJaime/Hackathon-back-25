const express = require("express");
const { postSession, getSession, getGlobalStats, postReportUsage, postAddDeposit, postClose, postCancel, getCalculateCost, getCanConsumeUnits} = require("./contract-controller");

const router = express.Router();

// GET
router.get("/session", getSession);
router.get("/stats", getGlobalStats);
router.get("/calculate-cost", getCalculateCost);
router.get("/can-consume", getCanConsumeUnits);


// POST
router.post("/start-session", postSession);
router.post("/report-usage", postReportUsage);
router.post("/add-deposit", postAddDeposit);
router.post("/close-session", postClose);
router.post("/cancel-session", postCancel);

module.exports = router;