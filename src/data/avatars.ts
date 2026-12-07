import usr101 from '@/assets/avatars/usr-101.jpg'
import usr102 from '@/assets/avatars/usr-102.jpg'
import usr103 from '@/assets/avatars/usr-103.jpg'
import usr104 from '@/assets/avatars/usr-104.jpg'
import usr105 from '@/assets/avatars/usr-105.jpg'
import usr106 from '@/assets/avatars/usr-106.jpg'
import usr107 from '@/assets/avatars/usr-107.jpg'
import usr108 from '@/assets/avatars/usr-108.jpg'
import usr109 from '@/assets/avatars/usr-109.jpg'
import usr110 from '@/assets/avatars/usr-110.jpg'
import usr111 from '@/assets/avatars/usr-111.jpg'
import usr112 from '@/assets/avatars/usr-112.jpg'
import usr113 from '@/assets/avatars/usr-113.jpg'
import usr114 from '@/assets/avatars/usr-114.jpg'
import usr115 from '@/assets/avatars/usr-115.jpg'
import usr116 from '@/assets/avatars/usr-116.jpg'

export const AVATAR_POOL = [
  usr101,
  usr102,
  usr103,
  usr104,
  usr105,
  usr106,
  usr107,
  usr108,
  usr109,
  usr110,
  usr111,
  usr112,
  usr113,
  usr114,
  usr115,
  usr116,
] as const

export const USER_AVATARS: Record<string, string> = {
  'USR-101': usr101,
  'USR-102': usr102,
  'USR-103': usr103,
  'USR-104': usr104,
  'USR-105': usr105,
  'USR-106': usr106,
  'USR-107': usr107,
  'USR-108': usr108,
  'USR-109': usr109,
  'USR-110': usr110,
  'USR-111': usr111,
  'USR-112': usr112,
  'USR-113': usr113,
  'USR-114': usr114,
  'USR-115': usr115,
  'USR-116': usr116,
}

export function getAvatarForUser(key: string): string {
  if (USER_AVATARS[key]) return USER_AVATARS[key]
  let hash = 0
  for (let i = 0; i < key.length; i++) {
    hash = (hash * 31 + key.charCodeAt(i)) >>> 0
  }
  return AVATAR_POOL[hash % AVATAR_POOL.length]
}
