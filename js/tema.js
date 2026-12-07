(function () {
    var tema = 'dark', recolhido = false;
    try {
        tema = localStorage.getItem('kf-tema') || 'dark';
        recolhido = localStorage.getItem('kf-menu') === '1';
    } catch (e) { }
    document.documentElement.setAttribute('data-bs-theme', tema);
    if (recolhido) document.documentElement.classList.add('menu-recolhido');
})();
