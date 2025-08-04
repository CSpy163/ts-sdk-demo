import type { SDKConfig, APIResponse, RequestOptions } from '../types'

export class HttpClient {
  private config: SDKConfig

  constructor(config: SDKConfig) {
    this.config = config
  }

  updateConfig(config: SDKConfig): void {
    this.config = config
  }

  async request<T = any>(endpoint: string, options: RequestOptions = {}): Promise<APIResponse<T>> {
    const {
      method = 'GET',
      headers = {},
      params,
      data
    } = options

    const url = new URL(endpoint, this.config.baseURL)
    
    // 添加查询参数
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          url.searchParams.append(key, String(value))
        }
      })
    }

    const requestHeaders: HeadersInit = {
      'Content-Type': 'application/json',
      ...headers
    }

    // 添加API Key
    if (this.config.apiKey) {
      requestHeaders['Authorization'] = `Bearer ${this.config.apiKey}`
    }

    const requestInit: RequestInit = {
      method,
      headers: requestHeaders
    }

    // 添加请求体
    if (data && ['POST', 'PUT', 'PATCH'].includes(method)) {
      requestInit.body = JSON.stringify(data)
    }

    try {
      const controller = new AbortController()
      const timeoutId = setTimeout(() => controller.abort(), this.config.timeout || 10000)
      
      requestInit.signal = controller.signal

      const response = await fetch(url.toString(), requestInit)
      clearTimeout(timeoutId)

      const responseData = await response.json()

      if (!response.ok) {
        return {
          success: false,
          error: responseData.message || `HTTP ${response.status}: ${response.statusText}`,
          code: response.status
        }
      }

      return {
        success: true,
        data: responseData,
        code: response.status
      }
    } catch (error) {
      if (error instanceof Error) {
        if (error.name === 'AbortError') {
          return {
            success: false,
            error: 'Request timeout',
            code: 408
          }
        }
        return {
          success: false,
          error: error.message,
          code: 0
        }
      }
      return {
        success: false,
        error: 'Unknown error occurred',
        code: 0
      }
    }
  }
}