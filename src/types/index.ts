// 基础类型定义
export interface SDKConfig {
  apiKey?: string
  baseURL?: string
  timeout?: number
  debug?: boolean
}

export interface APIResponse<T = any> {
  success: boolean
  data?: T
  error?: string
  code?: number
}

export interface RequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE'
  headers?: Record<string, string>
  params?: Record<string, any>
  data?: any
}

export interface User {
  id: string
  name: string
  email: string
  createdAt: Date
}

export interface PaginationOptions {
  page?: number
  limit?: number
  sort?: string
  order?: 'asc' | 'desc'
}

export interface PaginatedResponse<T> extends APIResponse<T[]> {
  pagination?: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}