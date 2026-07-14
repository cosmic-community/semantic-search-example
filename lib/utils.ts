import { getMetafieldValue } from '@/lib/cosmic'
import type { Doc, Category } from '@/types'

export function getDocCategory(doc: Doc): Category | null {
  const category = doc.metadata?.category
  if (category && typeof category === 'object' && 'id' in category) {
    return category as Category
  }
  return null
}

export function getDocTitle(doc: Doc): string {
  return getMetafieldValue(doc.metadata?.title) || doc.title
}

export function getDocSummary(doc: Doc): string {
  return getMetafieldValue(doc.metadata?.summary)
}

export function getDocType(doc: Doc): string {
  return getMetafieldValue(doc.metadata?.doc_type)
}

export function getCategoryName(category: Category): string {
  return getMetafieldValue(category.metadata?.name) || category.title
}

export function getCategoryDescription(category: Category): string {
  return getMetafieldValue(category.metadata?.description)
}