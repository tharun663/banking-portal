const User = require("../models/User");
const Transaction = require("../models/Transaction");


// Deposit Money
exports.deposit = async (req, res) => {
  try {

    const { email, amount } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.json({ message: "User not found" });
    }

    user.balance += Number(amount);
    await user.save();

    const transaction = new Transaction({
      userId: user._id,
      type: "deposit",
      amount
    });

    await transaction.save();

    res.json({
      message: "Deposit Successful",
      balance: user.balance
    });

  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};



// Withdraw Money
exports.withdraw = async (req, res) => {
  try {

    const { email, amount } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.json({ message: "User not found" });
    }

    if (user.balance < amount) {
      return res.json({ message: "Insufficient Balance" });
    }

    user.balance -= Number(amount);
    await user.save();

    const transaction = new Transaction({
      userId: user._id,
      type: "withdraw",
      amount
    });

    await transaction.save();

    res.json({
      message: "Withdraw Successful",
      balance: user.balance
    });

  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};



// Transfer Money
exports.transfer = async (req, res) => {
  try {

    const { senderEmail, receiverEmail, amount } = req.body;

    const sender = await User.findOne({ email: senderEmail });
    const receiver = await User.findOne({ email: receiverEmail });

    if (!sender) {
      return res.json({ message: "Sender not found" });
    }

    if (!receiver) {
      return res.json({ message: "Receiver not found" });
    }

    if (sender.balance < amount) {
      return res.json({ message: "Insufficient Balance" });
    }

    sender.balance -= Number(amount);
    receiver.balance += Number(amount);

    await sender.save();
    await receiver.save();

    const transaction = new Transaction({
      userId: sender._id,
      type: "transfer",
      amount
    });

    await transaction.save();

    res.json({
      message: "Transfer Successful",
      senderBalance: sender.balance
    });

  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};



// Transaction History
exports.getTransactions = async (req, res) => {
  try {

    const { email } = req.params;

    const user = await User.findOne({ email });

    if (!user) {
      return res.json({ message: "User not found" });
    }

    const transactions = await Transaction.find({ userId: user._id });

    res.json(transactions);

  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};



// Check Balance
exports.getBalance = async (req, res) => {
  try {

    const { email } = req.params;

    const user = await User.findOne({ email });

    if (!user) {
      return res.json({ message: "User not found" });
    }

    res.json({
      balance: user.balance
    });

  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};