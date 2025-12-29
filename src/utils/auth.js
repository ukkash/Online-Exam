// Simple helper functions for authentication-related localStorage operations.
// Keeps localStorage access in one place and returns clear values.

export function getRole() {
  try {
    return localStorage.getItem('role');
  } catch (e) {
    return null;
  }
}

export function setRole(role) {
  try {
    localStorage.setItem('role', role);
  } catch (e) {}
}

export function removeRole() {
  try {
    localStorage.removeItem('role');
  } catch (e) {}
}

export function getUserEmail() {
  try {
    return localStorage.getItem('userEmail');
  } catch (e) {
    return null;
  }
}

export function setUserEmail(email) {
  try {
    localStorage.setItem('userEmail', email);
  } catch (e) {}
}
