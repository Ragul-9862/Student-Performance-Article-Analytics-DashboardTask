const mongoose = require('mongoose');

const AnalyticsSchema = new mongoose.Schema({
  articleId: { type: mongoose.Schema.Types.ObjectId, ref: 'Article', required: true, index: true },
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  views: { type: Number, default: 0 },
  duration: { type: Number, default: 0 }, // total seconds spent
  progress: { type: Number, default: 0 }, // 0-100 percent (latest progress)
  lastViewedAt: { type: Date }
}, { timestamps: true });

AnalyticsSchema.index({ articleId: 1, studentId: 1 }, { unique: true });

module.exports = mongoose.model('Analytics', AnalyticsSchema);
