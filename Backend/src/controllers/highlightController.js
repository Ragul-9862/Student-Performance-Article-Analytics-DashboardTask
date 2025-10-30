const Highlight = require('../models/Highlight');

exports.createHighlight = async (req, res) => {
  // expects { articleId, text, note, range (optional) }
  const { articleId, text, note, range } = req.body;
  try {
    const highlight = new Highlight({
      studentId: req.user.id,
      articleId,
      text,
      note,
      range
    });
    await highlight.save();
    res.status(201).json(highlight);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};

exports.getHighlightsForArticle = async (req, res) => {
  // /api/student/highlights/:articleId
  const { articleId } = req.params;
  try {
    const highlights = await Highlight.find({ studentId: req.user.id, articleId }).sort({ timestamp: -1 });
    res.json(highlights);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};

exports.getAllHighlights = async (req, res) => {
  try {
    const highlights = await Highlight.find({ studentId: req.user.id }).populate('articleId','title category');
    res.json(highlights);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};
