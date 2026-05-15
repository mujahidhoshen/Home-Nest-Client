// Service worker registration and management
export function registerServiceWorker() {
  if (!("serviceWorker" in navigator)) {
    return console.log("Service Workers not supported in this browser");
  }

  navigator.serviceWorker.register("/sw.js")
    .then((registration) => {
      console.log("Service Worker registered successfully:", registration);
      return registration;
    })
    .catch((error) => {
      console.log("Service Worker registration failed:", error);
    });
}

export function unregisterServiceWorker() {
  if (!("serviceWorker" in navigator)) {
    return Promise.resolve();
  }

  return navigator.serviceWorker.getRegistrations()
    .then((registrations) => {
      return Promise.all(
        registrations.map((registration) => registration.unregister())
      );
    });
}

export async function updateServiceWorker() {
  const registration = await navigator.serviceWorker.ready;
  return registration.update();
}

export function listenForServiceWorkerUpdates(callback) {
  if (!("serviceWorker" in navigator)) {
    return;
  }

  navigator.serviceWorker.addEventListener("controllerchange", callback);
}
