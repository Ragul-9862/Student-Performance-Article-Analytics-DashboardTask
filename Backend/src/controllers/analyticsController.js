const Analytics = require('../models/Analytics');
const Article = require('../models/Article');
const mongoose = require('mongoose');

exports.totalViewsPerArticle = async (req, res) => {
  // returns [{ articleId, title, views }]
  try {
    const agg = await Analytics.aggregate([
      {
        $group: {
          _id: '$articleId',
          totalViews: { $sum: '$views' }
        }
      },
      {
        $lookup: {
          from: 'articles',
          localField: '_id',
          foreignField: '_id',
          as: 'article'
        }
      },
      { $unwind: '$article' },
      {
        $project: {
          articleId: '$_id',
          title: '$article.title',
          views: '$totalViews'
        }
      },
      { $sort: { views: -1 } }
    ]);
    res.json(agg);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};

exports.mostViewedCategories = async (req, res) => {
  // returns [{ category, views }]
  try {
    const agg = await Analytics.aggregate([
      {
        $lookup: {
          from: 'articles',
          localField: 'articleId',
          foreignField: '_id',
          as: 'article'
        }
      },
      { $unwind: '$article' },
      {
        $group: {
          _id: '$article.category',
          views: { $sum: '$views' },
          totalDuration: { $sum: '$duration' }
        }
      },
      { $project: { category: '$_id', views: 1, totalDuration: 1 } },
      { $sort: { views: -1 } }
    ]);
    res.json(agg);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};

exports.studentWiseProgress = async (req, res) => {
  try {
    const { studentId } = req.query;
    const match = studentId ? { studentId: new mongoose.Types.ObjectId(studentId) } : {};

    const agg = await Analytics.aggregate([
      { $match: match },
      {
        $lookup: {
          from: "users",
          localField: "studentId",
          foreignField: "_id",
          as: "student"
        }
      },
      { $unwind: "$student" },
      {
        $group: {
          _id: "$student._id",
          studentName: { $first: "$student.name" },
          avgProgress: { $avg: "$progress" },
          totalViews: { $sum: "$views" },
          totalDuration: { $sum: "$duration" } // in seconds
        }
      },
      { $sort: { studentName: 1 } }
    ]);

    res.json(agg);
  } catch (err) {
    console.error("❌ Error in studentWiseProgress:", err);
    res.status(500).send("Server error");
  }
};

// Dashboard aggregator
exports.dashboardForTeacher = async (req, res) => {
  // returns: { articlesCreated, totalStudentsRead, topCategories: [{category,views}], articlesViews: [...] }
  try {
    const teacherId = req.user.id;
    const articlesCreated = await Article.countDocuments({ createdBy: teacherId });

    // total distinct students who read teacher's articles
    const teacherArticles = await Article.find({ createdBy: teacherId }).select('_id category');
    const articleIds = teacherArticles.map(a => a._id);
    const distinctStudents = await Analytics.distinct('studentId', { articleId: { $in: articleIds } });
    const totalStudentsRead = distinctStudents.length;

    // top 3 categories (views)
    const topCategories = await Analytics.aggregate([
      { $match: { articleId: { $in: articleIds } } },
      { $lookup: { from: 'articles', localField: 'articleId', foreignField: '_id', as: 'article' } },
      { $unwind: '$article' },
      {
        $group: {
          _id: '$article.category',
          views: { $sum: '$views' }
        }
      },
      { $project: { category: '$_id', views: 1 } },
      { $sort: { views: -1 } },
      { $limit: 3 }
    ]);

    // articles vs views
    const articlesViews = await Analytics.aggregate([
      { $match: { articleId: { $in: articleIds } } },
      { $group: { _id: '$articleId', views: { $sum: '$views' } } },
      { $lookup: { from: 'articles', localField: '_id', foreignField: '_id', as: 'article' } },
      { $unwind: '$article' },
      { $project: { articleId: '$_id', title: '$article.title', views: 1 } },
      { $sort: { views: -1 } }
    ]);

    res.json({ articlesCreated, totalStudentsRead, topCategories, articlesViews });
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};

exports.studentProgress = async (req, res) => {
  try {
    const studentId = req.user.id;

    const progressData = await Analytics.find({ studentId })
      .populate('articleId', 'title category') // get article details
      .lean();

    const formatted = progressData.map((a) => ({
      title: a.articleId?.title || 'Untitled',
      category: a.articleId?.category || 'General',
      duration: a.duration || 0,
      progress: a.progress || 0,
      views: a.views || 0,
    }));

    res.json(formatted);
  } catch (err) {
    console.error('Error fetching student progress:', err);
    res.status(500).json({ message: 'Server error' });
  }
};