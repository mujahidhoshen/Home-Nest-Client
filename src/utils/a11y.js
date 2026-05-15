// Accessibility utilities
export const a11y = {
  announceToScreenReader(message, priority = "polite") {
    const announcement = document.createElement("div");
    announcement.setAttribute("role", "status");
    announcement.setAttribute("aria-live", priority);
    announcement.setAttribute("aria-atomic", "true");
    announcement.textContent = message;
    document.body.appendChild(announcement);

    setTimeout(() => announcement.remove(), 1000);
  },

  setAriaLabel(element, label) {
    element?.setAttribute("aria-label", label);
  },

  setAriaDescription(element, description) {
    element?.setAttribute("aria-description", description);
  },

  setAriaHidden(element, hidden = true) {
    element?.setAttribute("aria-hidden", hidden);
  },

  setAriaPressed(element, pressed) {
    element?.setAttribute("aria-pressed", pressed);
  },

  setAriaDisabled(element, disabled) {
    element?.setAttribute("aria-disabled", disabled);
  },

  makeFocusable(element) {
    if (!element.hasAttribute("tabindex")) {
      element.setAttribute("tabindex", "0");
    }
  },

  focusElement(element) {
    element?.focus();
  }
};
