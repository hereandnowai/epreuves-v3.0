const prisma = require('../lib/prisma');

const getMyResults = async (req, res) => {
  const userId = req.user.userId;
  try {
    const results = await prisma.result.findMany({
      where: { userId },
      include: {
        exam: {
          select: { title: true }
        }
      },
      orderBy: { createdAt: 'desc' }
    });
    res.json(results);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching results' });
  }
};

const getAllResults = async (req, res) => {
  try {
    const results = await prisma.result.findMany({
      include: {
        user: {
          select: { name: true, email: true }
        },
        exam: {
          select: { title: true }
        }
      },
      orderBy: { createdAt: 'desc' }
    });
    res.json(results);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching results' });
  }
};

module.exports = {
  getMyResults,
  getAllResults,
};
