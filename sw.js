/* Recebe os avisos com o app fechado. Não guarda páginas: o app sempre abre a versão nova. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));

self.addEventListener('push', (e) => {
  let a = {};
  try { a = e.data.json(); } catch { /* aviso vazio: mostra o texto padrão */ }
  e.waitUntil(self.registration.showNotification(a.titulo || 'Equipe de Música', {
    body: a.texto || 'Há novidades na agenda.', tag: a.etiqueta, icon: 'logo192.png', lang: 'pt-BR', data: { aba: a.aba || 'agenda' },
  }));
});

self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const { aba } = e.notification.data;
  e.waitUntil((async () => {
    const [janela] = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    if (!janela) return self.clients.openWindow(`./?aba=${aba}`);
    janela.postMessage({ aba });
    return janela.focus();
  })());
});
