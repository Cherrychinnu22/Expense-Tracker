const express = require("express");
const router = express.Router();

const Transaction = require("../models/Transaction");
const authMiddleware = require("../middleware/authMiddleware");


// ADD TRANSACTION
router.post("/", authMiddleware, async (req, res) => {

    try {

        const { title, amount, category, date, notes } = req.body;

        const transaction = new Transaction({

            userId: req.user.id,
            title,
            amount,
            category,
            date,
            notes

        });

        await transaction.save();

        res.status(201).json({
            message: "Transaction added",
            transaction
        });

    } catch (error) {

        res.status(500).json({ message: error.message });

    }

});

// GET ALL TRANSACTIONS
router.get("/", authMiddleware, async (req, res) => {

    try {

        const transactions = await Transaction.find({
            userId: req.user.id
        }).sort({ date: -1 });

        res.json(transactions);

    } catch (error) {

        res.status(500).json({ message: error.message });

    }

});

// DELETE transaction
router.delete("/:id", authMiddleware, async (req, res) => {

  try {

    const transaction = await Transaction.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.id
    });

    if (!transaction) {
      return res.status(404).json({
        message: "Transaction not found"
      });
    }

    res.json({
      message: "Transaction deleted successfully"
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server error"
    });

  }

});


// UPDATE TRANSACTION
router.put("/:id", authMiddleware, async (req, res) => {

    try {

        const updatedTransaction = await Transaction.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.json({
            message: "Transaction updated successfully",
            updatedTransaction
        });

    } catch (error) {

        res.status(500).json({ message: error.message });

    }

});




module.exports = router;
