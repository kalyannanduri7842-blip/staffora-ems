export function isCompliantStaffPassword(password: string, email: string): boolean {
  if (password.length < 10) return false;
  if (!/[A-Z]/.test(password) || !/[a-z]/.test(password) || !/[0-9]/.test(password) || !/[^A-Za-z0-9]/.test(password)) {
    return false;
  }
  const at = email.indexOf('@');
  if (at > 0) {
    const local = email.slice(0, at).toLowerCase();
    if (local.length >= 3 && password.toLowerCase().includes(local)) return false;
  }
  return true;
}
