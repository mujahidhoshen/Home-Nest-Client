// Redux-like state management utility (lightweight alternative)
class StateManager {
  constructor(initialState = {}) {
    this.state = initialState;
    this.listeners = new Set();
    this.middleware = [];
  }

  getState() {
    return { ...this.state };
  }

  setState(updates) {
    const prevState = { ...this.state };
    this.state = { ...this.state, ...updates };
    this.notifyListeners(this.state, prevState);
  }

  subscribe(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  notifyListeners(nextState, prevState) {
    this.listeners.forEach((listener) => listener(nextState, prevState));
  }

  use(middleware) {
    this.middleware.push(middleware);
    return this;
  }

  async dispatch(action, payload) {
    for (const mw of this.middleware) {
      await mw(action, payload, this);
    }
  }
}

export function createStore(initialState) {
  return new StateManager(initialState);
}
