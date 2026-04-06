const prisma = require("../config/prisma")

exports.createRecord = async (req, res) => {
  try {
    const { title, amount, type, category } = req.body

    const record = await prisma.record.create({
      data: {
        title,
        amount,
        type,
        category,
        date: new Date(),
        userId: req.user.id,
      },
    })

    res.json(record)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

exports.getRecords = async (req, res) => {
  try {
    const records = await prisma.record.findMany({
      include: {
        user: true,
      },
    })

    res.json(records)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

exports.updateRecord = async (req, res) => {
  try {
    const { id } = req.params
    const { title, amount, type, category } = req.body

    const record = await prisma.record.update({
      where: { id: Number(id) },
      data: {
        title,
        amount,
        type,
        category,
      },
    })
    res.json(record)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

exports.deleteRecord = async (req, res) => {
  try {
    const { id } = req.params

    await prisma.record.delete({
      where: { id: Number(id) },
    })
    res.json({ message: "Record deleted" })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}
