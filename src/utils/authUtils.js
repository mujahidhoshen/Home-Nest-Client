// User authentication utilities
export function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

export function isPasswordStrong(password) {
  // At least 6 characters, 1 uppercase, 1 lowercase, 1 number
  const strongRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]{6,}$/;
  return strongRegex.test(password);
}

export function getPasswordStrength(password) {
  if (!password) return 0;
  let strength = 0;
  
  if (password.length >= 6) strength++;
  if (password.length >= 8) strength++;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength++;
  if (/\d/.test(password)) strength++;
  if (/[!@#$%^&*]/.test(password)) strength++;
  
  return strength;
}

export function getPasswordStrengthLabel(strength) {
  const labels = ["Very Weak", "Weak", "Fair", "Good", "Strong", "Very Strong"];
  return labels[strength] || "Unknown";
}

export function getPasswordStrengthColor(strength) {
  const colors = ["error", "warning", "warning", "info", "success", "success"];
  return colors[strength] || "neutral";
}

export function canUpdateProfile(profile) {
  return profile.displayName && profile.photoURL;
}

export function getUserInitials(user) {
  if (!user) return "AN";
  const names = (user.displayName || user.email).split(" ");
  return names
    .slice(0, 2)
    .map((n) => n[0])
    .join("")
    .toUpperCase();
}
