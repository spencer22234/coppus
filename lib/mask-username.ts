/**
 * Masks a username by showing only the first 3 letters followed by "***" and the last name if present
 * Examples:
 * - "JohnDoe" -> "Joh***Doe"
 * - "strawbeemilku" -> "str***"
 * - "John Doe" -> "Joh*** Doe"
 */
export function maskUsername(username: string): string {
  if (!username || username.length <= 3) {
    return username
  }

  // Check if username contains a space (first name + last name format)
  const parts = username.split(" ")

  if (parts.length > 1) {
    // Has space: mask first name, keep last name
    const firstName = parts[0]
    const lastName = parts.slice(1).join(" ")
    const maskedFirstName = firstName.substring(0, 3) + "***"
    return `${maskedFirstName} ${lastName}`
  }

  // No space: check if it's camelCase or has uppercase letters indicating last name
  const uppercaseMatch = username.match(/^([a-z]{3,})([A-Z][a-zA-Z]*)$/)

  if (uppercaseMatch) {
    // CamelCase detected (e.g., "johnDoe" or "strawbeeMilku")
    const firstName = uppercaseMatch[1]
    const lastName = uppercaseMatch[2]
    return `${firstName.substring(0, 3)}***${lastName}`
  }

  // Single word: just mask after first 3 letters
  return username.substring(0, 3) + "***"
}
