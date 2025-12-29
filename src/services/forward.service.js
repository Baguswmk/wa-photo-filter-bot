import { GROUPS } from '../config/groups.js'

export const forwardPhoto = async (sock, msg) => {
  await sock.copyNForward(
    GROUPS.TARGET,
    msg,
    true
  )
}
