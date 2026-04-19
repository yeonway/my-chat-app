
const express = require('express');
const passport = require('passport');
const User = require('../models/user');
const router = express.Router();

// 로그인 페이지
router.get('/login', (req, res) => {
  res.render('login');
});

// 회원가입 페이지
router.get('/register', (req, res) => {
  res.render('register');
});

// 회원가입 처리
router.post('/register', (req, res) => {
  const { username, password } = req.body;

  User.findOne({ username }, (err, existingUser) => {
    if (existingUser) {
      return res.redirect('/auth/register');
    }

    const newUser = new User({ username, password });
    newUser.save((err) => {
      if (err) return res.redirect('/auth/register');
      res.redirect('/auth/login');
    });
  });
});

// 로그인 처리
router.post('/login', passport.authenticate('local', {
  successRedirect: '/chat',
  failureRedirect: '/auth/login',
}));

module.exports = router;
