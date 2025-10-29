importScripts(
  "https://www.gstatic.com/firebasejs/9.6.1/firebase-app-compat.js"
);
importScripts(
  "https://www.gstatic.com/firebasejs/9.6.1/firebase-messaging-compat.js"
);

const defaultConfig = {
  apiKey: "AIzaSyDvEARkb1cYyktqV2TsgZ-rvzxRopaVPQI",
  authDomain: "twin-notifications.firebaseapp.com",
  projectId: "twin-notifications",
  storageBucket: "twin-notifications.firebasestorage.app",
  messagingSenderId: "134145055004",
  appId: "1:134145055004:web:27bac1ea17d987cea042d9",
};

firebase.initializeApp(defaultConfig);
const messaging = firebase.messaging.isSupported() ? firebase.messaging() : null

function openDatabase() {
  return new Promise(function (resolve, reject) {
    const request = indexedDB.open("twin_push_messages");

    const createObjectStore = (db) => {
      if (!db.objectStoreNames.contains("messages")) {
        db.createObjectStore("messages", {
          keyPath: "id",
          autoIncrement: true,
        });
      }
    };

    request.onupgradeneeded = (event) => {
      const db = event.target.result;
      createObjectStore(db);
    };

    request.onsuccess = (event) => {
      const db = event.target.result;
      createObjectStore(db);
      resolve(event.target.result);
    };

    request.onerror = (event) => {
      reject(event.target.error);
    };
  });
}

openDatabase().then();

async function saveMessage(data) {
  const db = await openDatabase();

  if (!db.objectStoreNames.contains("messages")) {
    console.error('Object store "Messages" not found.');
    indexedDB.deleteDatabase("twin_push_messages");
    return;
  }

  const transaction = db.transaction("messages", "readwrite");
  const store = transaction.objectStore("messages");
  store.add(data);

  transaction.oncomplete = () => {
    console.log("Message saved successfully.");
  };

  transaction.onerror = (event) => {
    console.error("Transaction error:", event.target.error);
  };
}

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const action_ids = ["dismiss", "snooze"];

  if (action_ids.includes(event.action)) {
    // TODO - Make API Call
  } else {
    const pathname = event.notification.data?.link || "/";
    if (!pathname) return;
    const url = new URL(pathname, self.location.origin).href;

    event.waitUntil(
      self.clients
        .matchAll({ type: "window", includeUncontrolled: true })
        .then((clientsArr) => {
          const hadWindowToFocus = clientsArr.some((windowClient) => {
            if (windowClient.url === url) {
              windowClient.postMessage({
                type: "NOTIFICATION_CLICK",
                payload: event.notification.data,
              });
              return windowClient.focus(), true;
            } else {
              return false;
            }
          });

          if (!hadWindowToFocus)
            self.clients.openWindow(url).then((windowClient) => {
              windowClient ? windowClient.focus() : null;
              windowClient.postMessage({
                type: "NOTIFICATION_CLICK",
                payload: event.notification.data,
              });
            });
        })
    );
  }
});

messaging?.onBackgroundMessage(async (payload) => {
  try {
    await saveMessage(payload);
  } catch (error) {
    console.error("Error saving message:", error);
  }

  const notificationTitle = payload.data?.title;
  const meta_data = JSON.parse(payload.data.meta_data);
  const notificationOptions = {
    body: payload.data?.body,
    icon: "/icon.png",
    actions: meta_data.actions.map((item) => ({
      title: item.label,
      action: item.action.type,
    })),
    data: payload.data,
  };
  self.registration.showNotification(notificationTitle, notificationOptions);
});
