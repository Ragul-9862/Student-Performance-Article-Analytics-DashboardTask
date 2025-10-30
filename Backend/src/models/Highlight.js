const mongoose = require('mongoose');

const HighlightSchema = new mongoose.Schema({
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  articleId: { type: mongoose.Schema.Types.ObjectId, ref: 'Article', required: true, index: true },
  text: { type: String, required: true },
  note: { type: String },
  range: { type: mongoose.Schema.Types.Mixed }, // optional: {start, end} or serialized selector
  timestamp: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Highlight', HighlightSchema);
