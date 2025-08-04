import { JSEncrypt } from 'jsencrypt'

/**
 * RSA加密解密类
 * 支持浏览器环境的RSA加密解密操作
 */
export class RSAEncrypt {
  private encryptor: JSEncrypt
  private decryptor: JSEncrypt
  private publicKey: string
  private privateKey: string

  /**
   * 构造函数
   * @param privateKey 私钥（PEM格式）
   * @param publicKey 公钥（PEM格式）
   */
  constructor(privateKey?: string, publicKey?: string) {
    this.encryptor = new JSEncrypt()
    this.decryptor = new JSEncrypt()
    
    this.privateKey = privateKey || ''
    this.publicKey = publicKey || ''
    
    if (publicKey) {
      this.encryptor.setPublicKey(publicKey)
    }
    
    if (privateKey) {
      this.decryptor.setPrivateKey(privateKey)
    }
  }

  /**
   * 设置公钥
   * @param publicKey 公钥（PEM格式）
   */
  setPublicKey(publicKey: string): void {
    this.publicKey = publicKey
    this.encryptor.setPublicKey(publicKey)
  }

  /**
   * 设置私钥
   * @param privateKey 私钥（PEM格式）
   */
  setPrivateKey(privateKey: string): void {
    this.privateKey = privateKey
    this.decryptor.setPrivateKey(privateKey)
  }

  /**
   * 加密数据
   * @param data 要加密的数据
   * @returns 加密后的数据（Base64格式）
   */
  encrypt(data: string): string | false {
    if (!this.publicKey) {
      throw new Error('Public key is required for encryption')
    }
    return this.encryptor.encrypt(data)
  }

  /**
   * 解密数据
   * @param encryptedData 加密的数据（Base64格式）
   * @returns 解密后的原始数据
   */
  decrypt(encryptedData: string): string | false {
    if (!this.privateKey) {
      throw new Error('Private key is required for decryption')
    }
    return this.decryptor.decrypt(encryptedData)
  }

  /**
   * 生成RSA密钥对
   * @param keySize 密钥长度（默认2048位）
   * @returns 包含公钥和私钥的对象
   */
  static generateKeyPair(keySize: number = 2048): { publicKey: string; privateKey: string } {
    const crypt = new JSEncrypt({ default_key_size: `${keySize}` })
    const publicKey = crypt.getPublicKey()
    const privateKey = crypt.getPrivateKey()
    
    if (!publicKey || !privateKey) {
      throw new Error('Failed to generate key pair')
    }
    
    return {
      publicKey,
      privateKey
    }
  }

  /**
   * 获取当前公钥
   */
  getPublicKey(): string {
    return this.publicKey
  }

  /**
   * 获取当前私钥
   */
  getPrivateKey(): string {
    return this.privateKey
  }
}

/**
 * 加密工具类
 * 提供便捷的加密解密方法
 */
export class EncryptUtils {
  /**
   * 快速加密
   * @param data 要加密的数据
   * @param publicKey 公钥
   * @returns 加密后的数据
   */
  static quickEncrypt(data: string, publicKey: string): string | false {
    const rsa = new RSAEncrypt(undefined, publicKey)
    return rsa.encrypt(data)
  }

  /**
   * 快速解密
   * @param encryptedData 加密的数据
   * @param privateKey 私钥
   * @returns 解密后的数据
   */
  static quickDecrypt(encryptedData: string, privateKey: string): string | false {
    const rsa = new RSAEncrypt(privateKey)
    return rsa.decrypt(encryptedData)
  }

  /**
   * 生成密钥对
   * @param keySize 密钥长度
   * @returns 密钥对
   */
  static generateKeys(keySize?: number): { publicKey: string; privateKey: string } {
    return RSAEncrypt.generateKeyPair(keySize)
  }
}

// 全局变量导出（用于浏览器直接引用）
if (typeof window !== 'undefined') {
  (window as any).SDKEncrypt = {
    RSAEncrypt,
    EncryptUtils
  }
}