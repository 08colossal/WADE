/* =====================================================================
   WADE — Header/rodapé compartilhados (drawer mobile + voltar ao topo)
   IIFE: não declara nada no escopo global além de window.openSidebar /
   window.closeSidebar (usadas por Home/js/auth.js).
   ===================================================================== */
(function () {
    const MOBILE_MAX = 768;

    const hamburger = document.getElementById('hamburger');
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebar-overlay');
    const closeBtn = document.getElementById('sidebar-close');

    function openSidebar() {
        if (!sidebar || !overlay) return;
        sidebar.classList.add('open');
        overlay.classList.add('open');
    }

    function closeSidebar() {
        if (!sidebar || !overlay) return;
        sidebar.classList.remove('open');
        overlay.classList.remove('open');
    }

    window.openSidebar = openSidebar;
    window.closeSidebar = closeSidebar;

    if (hamburger) hamburger.addEventListener('click', openSidebar);
    if (closeBtn) closeBtn.addEventListener('click', closeSidebar);
    if (overlay) overlay.addEventListener('click', closeSidebar);

    /* Sidebar aberta e tela voltou ao desktop: fecha */
    window.addEventListener('resize', () => {
        if (window.innerWidth > MOBILE_MAX) closeSidebar();
    });

    /* ============= VOLTAR AO TOPO ============= */
    const btn = document.getElementById('back-to-top');
    if (btn) {
        const sync = () => {
            const show = window.scrollY > 400;
            btn.classList.toggle('visible', show);
            btn.hidden = !show;
        };
        window.addEventListener('scroll', sync, { passive: true });
        sync();
        btn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
})();
