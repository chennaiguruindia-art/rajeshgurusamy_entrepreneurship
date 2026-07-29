
        // countdown timer
        var initialMinutes = 15, minutes = initialMinutes, seconds = 0;
        var months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
        var now = new Date();
        var startDate = now.getDate() + 3;
        document.getElementById('startDate').textContent = startDate + 'th ' + months[now.getMonth()];

        function pad(n) {n = String(n); return n.length < 2 ? '0' + n : n;}
        function tick() {
            if (minutes === 0 && seconds === 0) {minutes = initialMinutes; seconds = 0;}
            else if (seconds === 0) {minutes--; seconds = 59;}
            else {seconds--;}
            var m = pad(minutes), s = pad(seconds);
            document.getElementById('timerMinutes').textContent = m;
            document.getElementById('timerSeconds').textContent = s;
            document.getElementById('timerMinutes2').textContent = m;
            document.getElementById('timerSeconds2').textContent = s;
        }
        setInterval(tick, 1000);

        // register button — shows a confirm popup first
        function openRegister() {
            document.getElementById('registerModal').classList.add('open');
        }
        function closeRegisterModal() {
            document.getElementById('registerModal').classList.remove('open');
        }
        function goToRegisterForm() {
            window.open('https://forms.gle/NWi18WU9gPquvoTR8', '_blank', 'noopener');
            closeRegisterModal();
        }

        // scroll reveal
        if ('IntersectionObserver' in window) {
            var obs = new IntersectionObserver(function (entries) {
                entries.forEach(function (en) {
                    if (en.isIntersecting) {en.target.classList.add('in'); obs.unobserve(en.target);}
                });
            }, {threshold: 0.12});
            document.querySelectorAll('.reveal').forEach(function (el) {obs.observe(el);});
        } else {
            document.querySelectorAll('.reveal').forEach(function (el) {el.classList.add('in');});
        }
    
