// Base Cosmic object interface
export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, unknown>;
  type: string;
  created_at: string;
  modified_at: string;
}

// Category object
export interface Category extends CosmicObject {
  type: 'categories';
  metadata: {
    name?: string;
    description?: string;
  };
}

// Doc object
export interface Doc extends CosmicObject {
  type: 'docs';
  metadata: {
    title?: string;
    summary?: string;
    content?: string;
    doc_type?: string;
    category?: Category | string;
  };
}

// Cosmic API list response
export interface CosmicResponse<T> {
  objects: T[];
  total: number;
  limit: number;
  skip: number;
}

// Semantic search result from Content RAG API
export interface SearchResult {
  object_id: string;
  slug: string;
  type: string;
  locale?: string;
  status?: string;
  score: number;
  snippet?: string;
}

export interface SearchApiResponse {
  results: SearchResult[];
}

// Type guards
export function isDoc(obj: CosmicObject): obj is Doc {
  return obj.type === 'docs';
}

export function isCategory(obj: CosmicObject): obj is Category {
  return obj.type === 'categories';
}