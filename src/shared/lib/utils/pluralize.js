/**
 * Returns 's' for plural or empty string for singular
 * @param {number} count - The count to check
 * @returns {string} - Returns 's' if count > 1, otherwise empty string
 */
export function pluralize(count) {
  return count > 1 ? "s" : "";
}
