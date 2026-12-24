// Service worker แบบเรียบง่าย: ทำให้ติดตั้งเป็นแอปบนมือถือได้ ไม่แคชข้อมูล จึงไม่มีปัญหาเวอร์ชันค้าง
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.mode === 'navigate') e.respondWith(fetch(e.request).catch(() => new Response('ไม่มีสัญญาณอินเทอร์เน็ต กรุณาลองใหม่', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } })));
});
