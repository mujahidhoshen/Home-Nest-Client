// Component composition utilities
export function composeClasses(...classes) {
  return classes.filter(Boolean).join(" ");
}

export function createComponentFactory(Component, defaultProps = {}) {
  return (props) => {
    return <Component {...defaultProps} {...props} />;
  };
}

export function withConditionalRender(Component, condition) {
  return (props) => {
    if (!condition(props)) return null;
    return <Component {...props} />;
  };
}

// Props validation helper
export function validateProps(props, schema) {
  const errors = [];

  for (const [key, rule] of Object.entries(schema)) {
    const value = props[key];

    if (rule.required && !value) {
      errors.push(`${key} is required`);
    }

    if (value && rule.type && typeof value !== rule.type) {
      errors.push(`${key} must be of type ${rule.type}`);
    }

    if (rule.validator && !rule.validator(value)) {
      errors.push(`${key} failed validation`);
    }
  }

  return {
    isValid: errors.length === 0,
    errors
  };
}

// Component display name setter
export function setDisplayName(Component, displayName) {
  Component.displayName = displayName;
  return Component;
}
