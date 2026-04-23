import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { demoCmsUsers } from '@/data/cms-users'
import type { CmsSessionUser, CmsUser, UserRole } from '@/lib/cms/types'

const SESSION_COOKIE = 'vibrantad_cms_session'
const DEV_SECRET = 'vibrantad-dev-session-secret'

type SessionPayload = CmsSessionUser & {
  exp: number
}

function getSessionSecret() {
  return process.env.CMS_SESSION_SECRET || (process.env.NODE_ENV !== 'production' ? DEV_SECRET : '')
}

function getConfiguredUsers(): CmsUser[] {
  const raw = process.env.CMS_USERS_JSON

  if (raw) {
    try {
      const parsed = JSON.parse(raw) as CmsUser[]
      return parsed.filter((user) => user.email && user.password && user.role && user.name)
    } catch {
      return []
    }
  }

  return process.env.NODE_ENV !== 'production' ? demoCmsUsers : []
}

function toBase64Url(input: string) {
  return Buffer.from(input).toString('base64url')
}

function fromBase64Url(input: string) {
  return Buffer.from(input, 'base64url').toString('utf8')
}

async function signValue(value: string) {
  const secret = getSessionSecret()

  if (!secret) {
    throw new Error('CMS_SESSION_SECRET is required in production.')
  }

  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  )

  const signature = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(value))
  return Buffer.from(signature).toString('base64url')
}

async function createSessionToken(user: CmsSessionUser) {
  const payload: SessionPayload = {
    ...user,
    exp: Date.now() + 1000 * 60 * 60 * 24 * 7,
  }

  const encodedPayload = toBase64Url(JSON.stringify(payload))
  const signature = await signValue(encodedPayload)

  return `${encodedPayload}.${signature}`
}

async function verifySessionToken(token: string) {
  const [payload, signature] = token.split('.')

  if (!payload || !signature) {
    return null
  }

  const expectedSignature = await signValue(payload)

  if (signature !== expectedSignature) {
    return null
  }

  const session = JSON.parse(fromBase64Url(payload)) as SessionPayload

  if (session.exp <= Date.now()) {
    return null
  }

  return session
}

export async function getCurrentCmsUser() {
  const token = (await cookies()).get(SESSION_COOKIE)?.value

  if (!token) {
    return null
  }

  try {
    return await verifySessionToken(token)
  } catch {
    return null
  }
}

export async function requireCmsUser(role?: UserRole) {
  const user = await getCurrentCmsUser()

  if (!user) {
    redirect('/admin/login')
  }

  if (role && user.role !== role) {
    redirect('/admin')
  }

  return user
}

export async function attemptCmsLogin(email: string, password: string) {
  const user = getConfiguredUsers().find(
    (candidate) => candidate.email.toLowerCase() === email.toLowerCase() && candidate.password === password,
  )

  if (!user) {
    return null
  }

  return {
    email: user.email,
    name: user.name,
    role: user.role,
  } satisfies CmsSessionUser
}

export async function establishCmsSession(user: CmsSessionUser) {
  const token = await createSessionToken(user)

  ;(await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
  })
}

export async function clearCmsSession() {
  ;(await cookies()).delete(SESSION_COOKIE)
}
