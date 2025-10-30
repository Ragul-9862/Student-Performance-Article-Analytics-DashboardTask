const Article = require('../models/Article');

// ✅ Create Article
exports.createArticle = async (req, res) => {
  try {
    const { title, category, description } = req.body;
    const image = req.files?.[0]?.filename || null;

    const article = new Article({
      title,
      category,
      description,
      image,
      createdBy: req.user.id,
    });

    await article.save();
    res.status(201).json(article);
  } catch (err) {
    console.error("Create error:", err);
    res.status(500).send('Server error');
  }
};

// ✅ Update Article
exports.updateArticle = async (req, res) => {
  try {
    const article = await Article.findById(req.params.id);
    if (!article) return res.status(404).json({ message: 'Not found' });

    // ✅ Only creator, teacher, or admin can edit
    if (
      article.createdBy.toString() !== req.user.id &&
      req.user.role !== 'teacher' &&
      req.user.role !== 'admin'
    ) {
      return res.status(403).json({ message: 'Forbidden' });
    }

    const { title, category, description } = req.body;
    if (title) article.title = title;
    if (category) article.category = category;
    if (description) article.description = description;
    if (req.files?.length > 0) article.image = req.files[0].filename;

    article.updatedAt = new Date();
    await article.save();
    res.json({ message: 'Article updated successfully', article });
  } catch (err) {
    console.error("Update error:", err);
    res.status(500).send('Server error');
  }
};

// ✅ Delete Article
exports.deleteArticle = async (req, res) => {
  try {
    const article = await Article.findById(req.params.id);
    if (!article) return res.status(404).json({ message: 'Article not found' });

    if (
      article.createdBy.toString() !== req.user.id &&
      req.user.role !== 'teacher' &&
      req.user.role !== 'admin'
    ) {
      return res.status(403).json({ message: 'Forbidden' });
    }

    await article.deleteOne();
    return res.status(200).json({ message: 'Article deleted successfully' });
  } catch (err) {
    console.error("Delete error:", err);
    res.status(500).json({ message: 'Server error' });
  }
};

// ✅ Get Single Article
exports.getArticle = async (req, res) => {
  try {
    const article = await Article.findById(req.params.id).populate('createdBy', 'name email');
    if (!article) return res.status(404).json({ message: 'Not found' });
    res.json(article);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};

// ✅ List All Articles
exports.listArticles = async (req, res) => {
  try {
    const { category, q, limit = 20, skip = 0 } = req.query;
    const filter = {};
    if (category) filter.category = category;
    if (q) filter.title = { $regex: q, $options: 'i' };

    const articles = await Article.find(filter)
      .sort({ createdAt: -1 })
      .limit(parseInt(limit))
      .skip(parseInt(skip))
      .select('title category description image createdAt');

    res.json(articles);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};

// ✅ Get All Categories
exports.getCategories = async (req, res) => {
  try {
    const categories = await Article.distinct('category');
    res.json(categories);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};
