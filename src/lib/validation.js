// Shared by the forms and the server, so both apply the same rules.
export function getPasswordError(password) {
  if (typeof password !== "string" || password.length < 6) {
    return "Password must be at least 6 characters";
  }
  if (!/[A-Z]/.test(password)) return "Password needs an uppercase letter";
  if (!/[a-z]/.test(password)) return "Password needs a lowercase letter";
  return null;
}

export function getNameError(name) {
  const length = typeof name === "string" ? name.trim().length : 0;
  return length < 2 || length > 60 ? "Name must be 2 to 60 characters" : null;
}

export const IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];
export const MAX_IMAGE_BYTES = 4 * 1024 * 1024;

export function getImageError(file) {
  if (!IMAGE_TYPES.includes(file.type)) return "Please choose a JPG, PNG or WebP image";
  if (file.size > MAX_IMAGE_BYTES) return "Images must be 4 MB or smaller";
  return null;
}

// Empty is allowed; use isRequired on the field where a number is needed.
export function getPhoneError(phone) {
  if (!phone || /^\+?[0-9][0-9 -]{6,18}$/.test(phone.trim())) return null;
  return "Please enter a valid phone number";
}
