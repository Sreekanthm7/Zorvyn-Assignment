const prisma = require("../config/prisma")

exports.getAnalytics = async (req, res) => {
  try {
    const byCategory = await prisma.record.groupBy({
      by: ["category"],
      _sum: { amount: true },
    })

    const byType = await prisma.record.groupBy({
      by: ["type"],
      _sum: { amount: true },
    })

    res.json({
      byCategory,
      byType,
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}
