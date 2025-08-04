import type { APIResponse, User, PaginatedResponse, PaginationOptions } from '../types'
import { HttpClient } from '../core/HttpClient'

export class UserAPI {
  private httpClient: HttpClient

  constructor(httpClient: HttpClient) {
    this.httpClient = httpClient
  }

  /**
   * 获取用户列表
   */
  async getUsers(options: PaginationOptions = {}): Promise<PaginatedResponse<User>> {
    const params = {
      page: options.page || 1,
      limit: options.limit || 10,
      sort: options.sort,
      order: options.order
    }

    return this.httpClient.request<User[]>('/users', {
      method: 'GET',
      params
    }) as Promise<PaginatedResponse<User>>
  }

  /**
   * 根据ID获取用户
   */
  async getUserById(id: string): Promise<APIResponse<User>> {
    return this.httpClient.request<User>(`/users/${id}`, {
      method: 'GET'
    })
  }

  /**
   * 创建用户
   */
  async createUser(userData: Omit<User, 'id' | 'createdAt'>): Promise<APIResponse<User>> {
    return this.httpClient.request<User>('/users', {
      method: 'POST',
      data: userData
    })
  }

  /**
   * 更新用户
   */
  async updateUser(id: string, userData: Partial<Omit<User, 'id' | 'createdAt'>>): Promise<APIResponse<User>> {
    return this.httpClient.request<User>(`/users/${id}`, {
      method: 'PUT',
      data: userData
    })
  }

  /**
   * 删除用户
   */
  async deleteUser(id: string): Promise<APIResponse<void>> {
    return this.httpClient.request<void>(`/users/${id}`, {
      method: 'DELETE'
    })
  }

  /**
   * 搜索用户
   */
  async searchUsers(query: string, options: PaginationOptions = {}): Promise<PaginatedResponse<User>> {
    const params = {
      q: query,
      page: options.page || 1,
      limit: options.limit || 10,
      sort: options.sort,
      order: options.order
    }

    return this.httpClient.request<User[]>('/users/search', {
      method: 'GET',
      params
    }) as Promise<PaginatedResponse<User>>
  }
}