import type { SDKConfig, APIResponse, RequestOptions } from '../types'
import { HttpClient } from './HttpClient'
import { Logger } from '../utils/Logger'

export default class SDK {
  private config: SDKConfig
  private httpClient: HttpClient
  private logger: Logger

  constructor(config: SDKConfig = {}) {
    this.config = {
      baseURL: 'https://api.example.com',
      timeout: 10000,
      debug: false,
      ...config
    }
    
    this.httpClient = new HttpClient(this.config)
    this.logger = new Logger(this.config.debug || false)
    
    this.logger.info('SDK initialized', this.config)
  }

  /**
   * 获取配置信息
   */
  getConfig(): SDKConfig {
    return { ...this.config }
  }

  /**
   * 更新配置
   */
  updateConfig(newConfig: Partial<SDKConfig>): void {
    this.config = { ...this.config, ...newConfig }
    this.httpClient.updateConfig(this.config)
    this.logger.setDebug(this.config.debug || false)
  }

  /**
   * 发送HTTP请求
   */
  async request<T = any>(endpoint: string, options: RequestOptions = {}): Promise<APIResponse<T>> {
    try {
      this.logger.debug('Making request', { endpoint, options })
      const response = await this.httpClient.request<T>(endpoint, options)
      this.logger.debug('Request completed', response)
      return response
    } catch (error) {
      this.logger.error('Request failed', error)
      throw error
    }
  }

  /**
   * 健康检查
   */
  async healthCheck(): Promise<APIResponse<{ status: string; timestamp: number }>> {
    return this.request('/health', { method: 'GET' })
  }
}