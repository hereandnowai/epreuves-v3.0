const prisma = require('../lib/prisma');

const createExam = async (req, res) => {
  const { title, description, duration, questions } = req.body;
  const creatorId = req.user.userId;

  try {
    const exam = await prisma.exam.create({
      data: {
        title,
        description,
        duration: parseInt(duration),
        creatorId,
        questions: {
          create: questions.map((q) => ({
            text: q.text,
            type: q.type || 'MULTIPLE_CHOICE',
            options: JSON.stringify(q.options),
            correctAnswer: q.correctAnswer,
            points: q.points || 1,
          })),
        },
      },
      include: {
        questions: true,
      },
    });

    res.status(201).json(exam);
  } catch (error) {
    console.error('Create exam error:', error);
    res.status(500).json({ message: 'Error creating exam' });
  }
};

const getAllExams = async (req, res) => {
  try {
    const exams = await prisma.exam.findMany({
      include: {
        _count: {
          select: { questions: true },
        },
      },
    });
    res.json(exams);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching exams' });
  }
};

const getExamById = async (req, res) => {
  const { id } = req.params;
  try {
    const exam = await prisma.exam.findUnique({
      where: { id: parseInt(id) },
      include: {
        questions: true,
      },
    });

    if (!exam) {
      return res.status(404).json({ message: 'Exam not found' });
    }

    // Parse options back to JSON
    exam.questions = exam.questions.map((q) => ({
      ...q,
      options: JSON.parse(q.options),
    }));

    res.json(exam);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching exam' });
  }
};

const deleteExam = async (req, res) => {
  const { id } = req.params;
  try {
    await prisma.exam.delete({
      where: { id: parseInt(id) },
    });
    res.json({ message: 'Exam deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting exam' });
  }
};

const submitExam = async (req, res) => {
  const { id } = req.params;
  const { answers } = req.body;
  const userId = req.user.userId;

  try {
    const exam = await prisma.exam.findUnique({
      where: { id: parseInt(id) },
      include: { questions: true },
    });

    if (!exam) {
      return res.status(404).json({ message: 'Exam not found' });
    }

    let score = 0;
    const questionResults = exam.questions.map((q) => {
      const isCorrect = q.correctAnswer === answers[q.id];
      if (isCorrect) score += q.points;
      return {
        questionId: q.id,
        studentAnswer: answers[q.id],
        isCorrect,
      };
    });

    const result = await prisma.result.create({
      data: {
        score,
        answers: JSON.stringify(answers),
        userId,
        examId: parseInt(id),
      },
    });

    res.status(201).json({
      message: 'Exam submitted successfully',
      score,
      totalPoints: exam.questions.reduce((acc, q) => acc + q.points, 0),
      resultId: result.id,
    });
  } catch (error) {
    console.error('Submit exam error:', error);
    res.status(500).json({ message: 'Error submitting exam' });
  }
};

module.exports = {
  createExam,
  getAllExams,
  getExamById,
  deleteExam,
  submitExam,
};
