import { describe, it, expect, beforeEach } from 'vitest'
import SDK from '@/core/SDK'
import type { SDKConfig } from '@/types'

describe('SDK', () => {
  let sdk: SDK
  const mockConfig: SDKConfig = {
    baseURL: 'https://api.example.com',
    apiKey: 'test-api-key',
    timeout: 5000,
    debug: false
  }

  beforeEach(() => {
    sdk = new SDK(mockConfig)
  })

  describe('constructor', () => {
    it('should create SDK instance with provided config', () => {
      expect(sdk).toBeInstanceOf(SDK)
      expect(sdk.getConfig()).toEqual(mockConfig)
    })

    it('should create SDK instance with default config when empty config provided', () => {
      const defaultSdk = new SDK({})
      expect(defaultSdk).toBeInstanceOf(SDK)
      expect(defaultSdk.getConfig().baseURL).toBe('https://api.example.com')
    })
  })

  describe('getConfig', () => {
    it('should return current configuration', () => {
      const config = sdk.getConfig()
      expect(config).toEqual(mockConfig)
    })
  })

  describe('updateConfig', () => {
    it('should update configuration partially', () => {
      const updates = { timeout: 10000 }
      sdk.updateConfig(updates)
      
      const updatedConfig = sdk.getConfig()
      expect(updatedConfig.timeout).toBe(10000)
      expect(updatedConfig.baseURL).toBe(mockConfig.baseURL)
    })
  })

  describe('healthCheck', () => {
    it('should return health status', async () => {
      const health = await sdk.healthCheck()
      expect(health).toHaveProperty('success')
      expect(health).toHaveProperty('data')
      expect(health.data).toHaveProperty('status')
      expect(health.data).toHaveProperty('timestamp')
      expect(typeof health.data?.timestamp).toBe('number')
    })
  })
})