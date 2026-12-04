/* Simple password screen to keep the site out of casual view before launch.
   Not real security: anyone reading this file can see the details.
   To remove it, delete this file and its <script> line in index.html. */

(function () {
    var USERNAME = 'BecomingX';
    var PASSWORD = 'BecomingX';
    var KEY = 'rf-unlocked';

    if (localStorage.getItem(KEY) === 'yes') return;

    document.documentElement.classList.add('locked');

    document.addEventListener('DOMContentLoaded', function () {
        var gate = document.createElement('div');
        gate.id = 'gate';
        gate.innerHTML =
            '<form class="gate-form">' +
                '<p class="gate-title">Running Free</p>' +
                '<label>Username<input name="u" autocomplete="username" required></label>' +
                '<label>Password<input name="p" type="password" autocomplete="current-password" required></label>' +
                '<p class="gate-error" hidden>That username or password isn’t right.</p>' +
                '<button class="button" type="submit">Enter</button>' +
            '</form>';
        document.body.appendChild(gate);

        var form = gate.querySelector('form');
        form.u.focus();

        form.addEventListener('submit', function (e) {
            e.preventDefault();
            if (form.u.value.trim() === USERNAME && form.p.value === PASSWORD) {
                localStorage.setItem(KEY, 'yes');
                document.documentElement.classList.remove('locked');
                gate.remove();
            } else {
                gate.querySelector('.gate-error').hidden = false;
                form.p.value = '';
                form.p.focus();
            }
        });
    });
})();
