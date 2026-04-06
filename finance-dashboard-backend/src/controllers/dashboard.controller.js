const prisma = require("../config/prisma");

exports.getDashboard = async (req, res) => {
  try {

    const totalRecords = await prisma.record.count();

    const totalAmount = await prisma.record.aggregate({
      _sum: {
        amount: true
      }
    });

    res.json({
      totalRecords,
      totalAmount: totalAmount._sum.amount || 0
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};