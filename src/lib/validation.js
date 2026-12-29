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
