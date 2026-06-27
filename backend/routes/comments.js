const router  = require('express').Router();
const auth    = require('../middleware/auth');
const Comment = require('../models/Comment');

router.get('/:postId', async (req, res) => {
  try {
    const comments = await Comment.find({ post: req.params.postId })
      .populate('author', 'username');
    res.json(comments);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

router.post('/:postId', auth, async (req, res) => {
  try {
    const comment = new Comment({
      content: req.body.content,
      author:  req.user.id,
      post:    req.params.postId
    });
    await comment.save();
    res.status(201).json(comment);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

router.delete('/:id', auth, async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.id);
    if (comment.author.toString() !== req.user.id)
      return res.status(403).json({ msg: 'Not authorized' });
    await comment.deleteOne();
    res.json({ msg: 'Comment deleted' });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

module.exports = router;