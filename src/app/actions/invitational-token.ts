'use server'

import jwt from 'jsonwebtoken'
interface CreateToken {
  invite: string
}
const inviteKey = process.env.JWT_SECRET_KEY || ''

export async function createToken({ invite }: CreateToken) {
  'use server'
  const token = jwt.sign({ invite }, inviteKey, { expiresIn: '1h' })

  return { token }
}

export async function verifyToken(token: string) {
  'use server'
  try {
    const decodedUriToken = decodeURIComponent(token)
    const decoded = jwt.verify(decodedUriToken, inviteKey)

    if (typeof decoded === 'string') {
      return false
    }

    return decoded.invite
  } catch (error) {
    if (error instanceof Error) {
      console.log('Error al verificar el token', error.name)
    } else {
      console.log('Error al verificar el token', error)
    }
    return false
  }
}

export const getRoomFromToken = async (token: string) => {
  const decodedUriToken = decodeURIComponent(token)
  try {
    const decodedToken = (await jwt.decode(decodedUriToken)) as { invite: string }
    return decodedToken.invite
  } catch (error) {
    console.log(error)
    return null
  }
}
