import roles from '../config/roles.json' assert { type: 'json' }

export const hasPermission = (number, allowedRoles) => {
  for (const role of allowedRoles) {
    if (roles[role]?.includes(number)) return true
  }
  return false
}
