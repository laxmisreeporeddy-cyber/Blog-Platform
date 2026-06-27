const mongoose = require('mongoose');

const PostSchema = new mongoose.Schema({
  title:    { type: String, required: true },
  content:  { type: String, required: true },
  category: { type: String, default: 'General',
    enum: ['Technology', 'Education', 'Travel', 'Food', 'General'] },
  author:   { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  likes:    [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }]
}, { timestamps: true });

module.exports = mongoose.model('Post', PostSchema);