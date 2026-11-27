/* ===== Menu structure — ObraPanel ===== */
(function (global) {
  global.MENU_SECTIONS = [
    {
      title: 'Principal',
      items: [
        { label: 'Dashboard', icon: 'dashboard', href: 'dashboard.html' },
      ],
    },
    {
      title: 'Gestão',
      items: [
        { label: 'Projetos', icon: 'package', href: 'projetos.html' },
        { label: 'Tarefas', icon: 'forms', href: 'tarefas.html' },
        { label: 'Equipe', icon: 'users', href: 'equipe.html' },
        { label: 'Despesas', icon: 'dollar', href: 'despesas.html' },
        { label: 'Clientes', icon: 'user', href: 'clientes.html' },
      ],
    },
    {
      title: 'Conta',
      items: [
        { label: 'Perfil', icon: 'user', href: 'profile.html' },
        { label: 'Configurações', icon: 'settings', href: 'settings.html' },
      ],
    },
  ];
})(window);
