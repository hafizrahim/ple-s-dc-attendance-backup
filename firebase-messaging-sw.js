importScripts(
  "https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js"
);

importScripts(
  "https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js"
);

firebase.initializeApp({
  apiKey: "AIzaSyBEYMCuoKz0kP5kGP0Vn7wvy1VBKTrdeZk",
  authDomain: "ple-s-attendance-system.firebaseapp.com",
  projectId: "ple-s-attendance-system",
  storageBucket: "ple-s-attendance-system.firebasestorage.app",
  messagingSenderId: "207023243233",
  appId: "1:207023243233:web:83f4d4fa28b8ad35af1ca0",
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const notificationTitle =
    payload.notification?.title || "PLE/S DC Attendance";

  const notificationOptions = {
    body: payload.notification?.body || "You have an attendance reminder.",
    icon: "./icon-192.png",
    badge: "./icon-192.png",
    data: {
      url: "./"
    }
  };

  self.registration.showNotification(
    notificationTitle,
    notificationOptions
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();

  event.waitUntil(
    clients.openWindow("./")
  );
});
