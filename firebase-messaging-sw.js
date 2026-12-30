/* Firebase Cloud Messaging service worker - SIPAK-AK */
importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: 'AIzaSyC78BkymyvVII8qF2z5nscLdZaG2P9XZdw',
  authDomain: 'sipak-ak-notifikasi.firebaseapp.com',
  projectId: 'sipak-ak-notifikasi',
  storageBucket: 'sipak-ak-notifikasi.firebasestorage.app',
  messagingSenderId: '506621964583',
  appId: '1:506621964583:web:6d30480b201ada00d17902'
});

const messaging = firebase.messaging();
messaging.onBackgroundMessage((payload) => {
  const title = payload.notification?.title || 'Notifikasi SIPAK-AK';
  const options = {
    body: payload.notification?.body || 'Ada pembaruan pelayanan surat.',
    icon: './icon-192.png',
    badge: './badge-72.png',
    tag: payload.data?.requestId || 'sipak-ak-notification',
    renotify: true,
    requireInteraction: true,
    data: { url: './' }
  };
  self.registration.showNotification(title, options);
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
    for (const client of clientList) {
      if ('focus' in client) return client.focus();
    }
    if (clients.openWindow) return clients.openWindow('./');
  }));
});
