// Notification service for user alerts
export const notificationService = {
  requestPermission: async () => {
    if (!("Notification" in window)) {
      console.log("Notifications not supported");
      return false;
    }

    if (Notification.permission === "granted") {
      return true;
    }

    if (Notification.permission !== "denied") {
      const permission = await Notification.requestPermission();
      return permission === "granted";
    }

    return false;
  },

  send: (title, options = {}) => {
    if (!("Notification" in window) || Notification.permission !== "granted") {
      return;
    }

    return new Notification(title, {
      icon: "/logo.png",
      badge: "/badge.png",
      ...options
    });
  },

  sendPropertyAlert: (property) => {
    notificationService.send(`New property: ${property.title}`, {
      body: `$${property.price} - ${property.address}`,
      tag: `property-${property.id}`,
      requireInteraction: false
    });
  },

  sendReviewAlert: (review) => {
    notificationService.send("New review received", {
      body: `${review.reviewer} left a ${review.rating}-star review`,
      tag: `review-${review.id}`
    });
  }
};
