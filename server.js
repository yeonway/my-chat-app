const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const app = express();
const server = http.createServer(app);
const io = socketIo(server);

app.use(express.static('public'));  // 정적 파일 서비스

// 로그인 처리
app.post('/login', (req, res) => {
    const { email, password } = req.body;
    // 이메일과 비밀번호를 확인하여 인증 처리
    if (email === 'admin@example.com' && password === 'password123') {
        res.send('로그인 성공');
    } else {
        res.status(401).send('로그인 실패');
    }
});

// 회원가입 처리
app.post('/signup', (req, res) => {
    const { email, password } = req.body;
    // 회원가입 로직 처리 (예: DB에 저장)
    res.send('회원가입 성공');
});

// 기본 페이지 라우팅
app.get('/', (req, res) => {
    res.sendFile(__dirname + '/public/index.html');
});

server.listen(3000, () => {
    console.log('서버가 http://localhost:3000에서 실행 중입니다.');
});
