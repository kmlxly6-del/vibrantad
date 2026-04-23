import type { CmsUser } from '@/lib/cms/types'

export const demoCmsUsers: CmsUser[] = [
  {
    email: 'admin@vibrantad.local',
    password: 'Admin123!',
    name: 'VibrantAd Admin',
    role: 'admin',
  },
  {
    email: 'copywriter@vibrantad.local',
    password: 'Copy123!',
    name: 'VibrantAd Copywriter',
    role: 'copywriter',
  },
]
