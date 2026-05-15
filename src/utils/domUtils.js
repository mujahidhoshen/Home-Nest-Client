// DOM utilities
export const domUtils = {
  addClass(element, className) {
    element?.classList.add(className);
  },

  removeClass(element, className) {
    element?.classList.remove(className);
  },

  toggleClass(element, className) {
    element?.classList.toggle(className);
  },

  hasClass(element, className) {
    return element?.classList.contains(className);
  },

  getElements(selector) {
    return document.querySelectorAll(selector);
  },

  getElementById(id) {
    return document.getElementById(id);
  },

  createElement(tag, attributes = {}, content = "") {
    const element = document.createElement(tag);
    Object.entries(attributes).forEach(([key, value]) => {
      element.setAttribute(key, value);
    });
    if (content) {
      element.textContent = content;
    }
    return element;
  },

  remove(element) {
    element?.remove();
  },

  hide(element) {
    if (element) {
      element.style.display = "none";
    }
  },

  show(element) {
    if (element) {
      element.style.display = "";
    }
  }
};
