// 로그인 폼 처리
document.getElementById('login-form').addEventListener('submit', function (e) {
    e.preventDefault();

    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;

    fetch('/login', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
    })
        .then(response => response.text())
        .then(data => {
            alert(data); // 로그인 결과 출력
            if (data === '로그인 성공') {
                window.location.href = '/chat'; // 로그인 성공 후 채팅 페이지로 이동
            }
        })
        .catch(err => alert('로그인 실패'));
});

// 회원가입 폼 처리
document.getElementById('signup-form').addEventListener('submit', function (e) {
    e.preventDefault();

    const email = document.getElementById('signup-email').value;
    const password = document.getElementById('signup-password').value;

    fetch('/signup', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
    })
        .then(response => response.text())
        .then(data => alert(data)) // 회원가입 결과 출력
        .catch(err => alert('회원가입 실패'));
});
