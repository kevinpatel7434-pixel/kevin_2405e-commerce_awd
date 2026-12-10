export function getPrimaryAdminEmail() {
  return process.env.ADMIN_EMAIL?.trim().toLowerCase() || 'kevinpatel7434@gmail.com';
}

export function isPrimaryAdminEmail(email) {
  return typeof email === 'string'
    && email.trim().toLowerCase() === getPrimaryAdminEmail();
}
