
const express = require('express');
const router = express.Router();
const Message = require('../models/message');

// 채팅 페이지
router.get('/', (req, res) => {
  res.render('chat');
});

// 메시지 저장
router.post('/message', (req, res) => {
  const { content, sender } = req.body;

  const newMessage = new Message({ content, sender });
  newMessage.save((err) => {
    if (err) return res.status(500).send('메시지 저장 실패');
    res.status(200).send('메시지 저장 성공');
  });
});

module.exports = router;
