import { IMAGE_BASE_URL } from '@/api'

export function getImageUrl(imagePath) {
  if (!imagePath) return ''
  return `${IMAGE_BASE_URL}${imagePath}`
}
