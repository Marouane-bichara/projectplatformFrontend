export function buildInitials(firstName?: string | null, lastName?: string | null, fallback = '?'): string {
  const first = firstName?.trim().charAt(0) ?? '';
  const last = lastName?.trim().charAt(0) ?? '';
  const initials = `${first}${last}`.trim();
  return initials || fallback;
}
