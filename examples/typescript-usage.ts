// TypeScript 使用示例 - 展示完整的类型支持

// 导入 SDK 和相关类型
import SDK, { SDKConfig, APIResponse, User, PaginationOptions } from '../src/index'
import { delay, formatDate, isValidEmail } from '../src/utils'
import { UserAPI } from '../src/api'

// 1. 创建 SDK 实例时的类型提示
const config: SDKConfig = {
  apiKey: 'your-api-key',
  baseURL: 'https://api.example.com',
  timeout: 5000,
  debug: true
}

const sdk = new SDK(config)


// 2. 使用 SDK 方法时的类型提示和自动补全
async function demonstrateSDKTypes() {
  // getConfig() 返回 SDKConfig 类型
  const currentConfig: SDKConfig = sdk.getConfig()
  console.log('当前配置:', currentConfig.baseURL)

  // updateConfig() 接受 Partial<SDKConfig> 类型
  sdk.updateConfig({
    timeout: 10000,
    debug: false
  })

  // request() 方法支持泛型，指定返回数据类型
  try {
    // 指定返回类型为 User
    const userResponse: APIResponse<User> = await sdk.request<User>('/users/1', {
      method: 'GET'
    })

    if (userResponse.success && userResponse.data) {
      // TypeScript 知道 data 是 User 类型
      console.log('用户名:', userResponse.data.name)
      console.log('邮箱:', userResponse.data.email)
      console.log('创建时间:', userResponse.data.createdAt)
    }

    // 指定返回类型为 User 数组
    const usersResponse: APIResponse<User[]> = await sdk.request<User[]>('/users', {
      method: 'GET',
      params: {
        page: 1,
        limit: 10
      }
    })

    if (usersResponse.success && usersResponse.data) {
      // TypeScript 知道 data 是 User[] 类型
      usersResponse.data.forEach(user => {
        console.log(`用户: ${user.name} (${user.email})`)
      })
    }

  } catch (error) {
    console.error('请求失败:', error)
  }
}

// 3. 使用工具函数时的类型提示
async function demonstrateUtilTypes() {
  // delay 函数接受 number 类型参数
  await delay(1000) // 延迟 1 秒

  // formatDate 函数的类型提示
  const now = new Date()
  const formatted: string = formatDate(now, 'YYYY-MM-DD HH:mm:ss')
  console.log('格式化日期:', formatted)

  // isValidEmail 函数的类型提示
  const email = 'test@example.com'
  const isValid: boolean = isValidEmail(email)
  console.log(`${email} 是否有效:`, isValid)
}

// 4. 使用 API 模块时的类型提示
async function demonstrateAPITypes() {
  // 创建 UserAPI 实例需要 HttpClient
  const userAPI = new UserAPI(sdk['httpClient']) // 注意：实际使用中需要暴露 httpClient

  // 分页选项的类型提示
  const paginationOptions: PaginationOptions = {
    page: 1,
    limit: 20,
    sort: 'createdAt',
    order: 'desc'
  }

  try {
    // getUserById 返回 APIResponse<User> 类型
    const userResponse = await userAPI.getUserById('123')
    if (userResponse.success && userResponse.data) {
      const user: User = userResponse.data
      console.log('获取到用户:', user.name)
    }

    // getUsers 返回 PaginatedResponse<User> 类型
    const usersResponse = await userAPI.getUsers(paginationOptions)
    if (usersResponse.success && usersResponse.data) {
      console.log('用户列表:', usersResponse.data.length)
      if (usersResponse.pagination) {
        console.log('总页数:', usersResponse.pagination.totalPages)
      }
    }

    // createUser 需要 Omit<User, 'id' | 'createdAt'> 类型的数据
    const newUserData: Omit<User, 'id' | 'createdAt'> = {
      name: '新用户',
      email: 'newuser@example.com'
    }
    const createResponse = await userAPI.createUser(newUserData)
    
  } catch (error) {
    console.error('API 调用失败:', error)
  }
}

// 5. 自定义类型扩展示例
interface CustomAPIResponse<T> extends APIResponse<T> {
  timestamp: number
  requestId: string
}

// 6. 类型守卫函数示例
function isUser(obj: any): obj is User {
  return obj && 
         typeof obj.id === 'string' &&
         typeof obj.name === 'string' &&
         typeof obj.email === 'string' &&
         obj.createdAt instanceof Date
}

// 7. 使用类型守卫
function processUserData(data: unknown) {
  if (isUser(data)) {
    // TypeScript 现在知道 data 是 User 类型
    console.log('处理用户:', data.name)
    console.log('邮箱:', data.email)
  } else {
    console.log('数据不是有效的用户对象')
  }
}

// 8. 导出类型供其他文件使用
export type {
  SDKConfig,
  APIResponse,
  User,
  PaginationOptions,
  CustomAPIResponse
}

// 运行示例
async function runExamples() {
  console.log('=== SDK 类型示例 ===')
  await demonstrateSDKTypes()
  
  console.log('\n=== 工具函数类型示例 ===')
  await demonstrateUtilTypes()
  
  console.log('\n=== API 类型示例 ===')
  await demonstrateAPITypes()
  
  console.log('\n=== 类型守卫示例 ===')
  processUserData({ id: '1', name: 'Test', email: 'test@example.com', createdAt: new Date() })
  processUserData({ invalid: 'data' })
}

// 如果直接运行此文件
if (require.main === module) {
  runExamples().catch(console.error)
}