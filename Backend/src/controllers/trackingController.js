const Analytics = require('../models/Analytics');

exports.track = async (req, res) => {
  // expects { articleId, duration (seconds), progress (0-100), incrementView (boolean) }
  const { articleId, duration = 0, progress = 0, incrementView = false } = req.body;
  const studentId = req.user.id;
  try {
    const query = { articleId, studentId };
    const update = {
      $inc: { duration: parseInt(duration, 10) || 0, ...(incrementView ? { views: 1 } : {}) },
      $set: { lastViewedAt: new Date() },
    };

    // Update progress to the max of old/new (so progress doesn't regress)
    let doc = await Analytics.findOne(query);
    if (!doc) {
      const newDoc = new Analytics({
        articleId,
        studentId,
        views: incrementView ? 1 : 0,
        duration: parseInt(duration, 10) || 0,
        progress: progress || 0,
        lastViewedAt: new Date()
      });
      await newDoc.save();
      return res.json(newDoc);
    } else {
      // increment and update progress if greater
      doc.views += incrementView ? 1 : 0;
      doc.duration += parseInt(duration, 10) || 0;
      if ((progress || 0) > doc.progress) doc.progress = progress;
      doc.lastViewedAt = new Date();
      await doc.save();
      return res.json(doc);
    }
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};
