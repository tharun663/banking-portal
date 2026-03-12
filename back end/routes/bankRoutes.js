const express = require("express");
const router = express.Router();

// Import bank controller
const bankController = require("../controllers/bankController");


// Deposit Money
router.post("/deposit", bankController.deposit);


// Withdraw Money
router.post("/withdraw", bankController.withdraw);


// Transfer Money
router.post("/transfer", bankController.transfer);


// Get Transaction History
router.get("/transactions/:email", bankController.getTransactions);


// Get Account Balance
router.get("/balance/:email", bankController.getBalance);


// Export router
module.exports = router;