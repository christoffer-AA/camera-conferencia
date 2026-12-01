// necessário para o Chrome instalar como app; não guarda nada em cache (sempre pega a versão nova)
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => { });
