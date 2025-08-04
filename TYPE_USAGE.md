# 如何获取和使用 TypeScript 类型信息

本文档详细说明了如何在不同环境中获取和使用 SDK 的类型信息。

## 📁 类型声明文件位置

构建完成后，类型声明文件位于 `dist/` 目录下：

```
dist/
├── index.d.ts          # 主入口类型声明
├── core/
│   └── SDK.d.ts        # SDK 核心类型
├── types/
│   └── index.d.ts      # 接口和类型定义
├── utils/
│   └── index.d.ts      # 工具函数类型
└── api/
    └── index.d.ts      # API 模块类型
```

## 🔍 查看类型信息的方法

### 1. 在 IDE 中查看类型

#### VS Code / WebStorm
- **悬停查看**：将鼠标悬停在变量、函数或类上
- **转到定义**：`Ctrl+Click` (Windows) 或 `Cmd+Click` (Mac)
- **查看类型定义**：`Ctrl+Shift+P` → "Go to Type Definition"
- **智能提示**：输入时自动显示可用的属性和方法

```typescript
import SDK from 'your-sdk'

const sdk = new SDK() // 悬停查看 SDK 类型
sdk. // 输入点号后会显示所有可用方法
```

### 2. 通过 TypeScript 编译器查看

```bash
# 检查类型错误
npx tsc --noEmit --strict your-file.ts

# 生成类型声明文件
npx tsc --declaration --emitDeclarationOnly
```

### 3. 使用 TypeScript Playground

访问 [TypeScript Playground](https://www.typescriptlang.org/play) 并导入你的 SDK 来查看类型信息。

## 📖 主要类型接口

### SDK 配置类型

```typescript
interface SDKConfig {
  apiKey?: string      // API 密钥
  baseURL?: string     // 基础 URL
  timeout?: number     // 超时时间（毫秒）
  debug?: boolean      // 调试模式
}
```

### API 响应类型

```typescript
interface APIResponse<T = any> {
  success: boolean     // 请求是否成功
  data?: T            // 响应数据
  error?: string      // 错误信息
  code?: number       // 状态码
}
```

### 请求选项类型

```typescript
interface RequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE'
  headers?: Record<string, string>
  params?: Record<string, any>
  data?: any
}
```

### 用户类型

```typescript
interface User {
  id: string
  name: string
  email: string
  createdAt: Date
}
```

## 💡 在不同环境中使用类型

### 1. TypeScript 项目中使用

```typescript
// 导入类型和 SDK
import SDK, { SDKConfig, APIResponse, User } from 'your-sdk'

// 配置类型安全
const config: SDKConfig = {
  apiKey: 'your-key',
  baseURL: 'https://api.example.com'
}

const sdk = new SDK(config)

// 方法调用时的类型提示
async function getUser(id: string): Promise<User | null> {
  const response: APIResponse<User> = await sdk.request<User>(`/users/${id}`)
  return response.success ? response.data || null : null
}
```

### 2. JavaScript 项目中获得类型提示

即使在 JavaScript 项目中，也可以通过 JSDoc 注释获得类型提示：

```javascript
// @ts-check
const SDK = require('your-sdk')

/**
 * @type {import('your-sdk').SDKConfig}
 */
const config = {
  apiKey: 'your-key',
  baseURL: 'https://api.example.com'
}

const sdk = new SDK(config)

/**
 * @param {string} id
 * @returns {Promise<import('your-sdk').APIResponse<import('your-sdk').User>>}
 */
async function getUser(id) {
  return await sdk.request(`/users/${id}`)
}
```

### 3. 在 Node.js 中使用

```typescript
// CommonJS
const { default: SDK } = require('your-sdk')

// ES Modules
import SDK from 'your-sdk'

// 类型导入（仅 TypeScript）
import type { SDKConfig, APIResponse } from 'your-sdk'
```

### 4. 在浏览器中使用

```html
<!-- UMD 版本 -->
<script src="path/to/your-sdk.min.js"></script>
<script>
  // 全局变量 YourSDK 可用
  const sdk = new YourSDK({
    apiKey: 'your-key'
  })
</script>

<!-- ES Modules -->
<script type="module">
  import SDK from './path/to/your-sdk.js'
  const sdk = new SDK({ apiKey: 'your-key' })
</script>
```

## 🛠️ 开发时的类型检查

### 1. 启用严格模式

在 `tsconfig.json` 中启用严格的类型检查：

```json
{
  "compilerOptions": {
    "strict": true,
    "noImplicitAny": true,
    "strictNullChecks": true,
    "strictFunctionTypes": true
  }
}
```

### 2. 使用类型守卫

```typescript
function isUser(obj: any): obj is User {
  return obj && 
         typeof obj.id === 'string' &&
         typeof obj.name === 'string' &&
         typeof obj.email === 'string'
}

function processResponse(response: APIResponse<unknown>) {
  if (response.success && response.data && isUser(response.data)) {
    // TypeScript 现在知道 response.data 是 User 类型
    console.log(response.data.name)
  }
}
```

### 3. 泛型使用

```typescript
// 指定具体的返回类型
const userResponse = await sdk.request<User>('/users/1')
const usersResponse = await sdk.request<User[]>('/users')

// 使用联合类型
type UserOrError = User | { error: string }
const response = await sdk.request<UserOrError>('/users/1')
```

## 🔧 自定义类型扩展

### 1. 扩展现有接口

```typescript
// 扩展 SDK 配置
interface CustomSDKConfig extends SDKConfig {
  retryCount?: number
  customHeaders?: Record<string, string>
}

// 扩展 API 响应
interface TimestampedResponse<T> extends APIResponse<T> {
  timestamp: number
  requestId: string
}
```

### 2. 创建自定义类型

```typescript
// 基于现有类型创建新类型
type CreateUserData = Omit<User, 'id' | 'createdAt'>
type UpdateUserData = Partial<Pick<User, 'name' | 'email'>>
type UserSummary = Pick<User, 'id' | 'name'>
```

## 📚 类型文档生成

### 使用 TypeDoc 生成文档

```bash
# 安装 TypeDoc
npm install --save-dev typedoc

# 生成类型文档
npx typedoc src/index.ts
```

### 配置 TypeDoc

```json
// typedoc.json
{
  "entryPoints": ["src/index.ts"],
  "out": "docs",
  "theme": "default",
  "includeVersion": true,
  "excludePrivate": true
}
```

## 🎯 最佳实践

1. **始终导入类型**：使用 `import type` 进行类型导入
2. **使用泛型**：为 API 调用指定具体的返回类型
3. **类型守卫**：在运行时验证数据类型
4. **严格模式**：启用 TypeScript 的严格类型检查
5. **文档注释**：为复杂类型添加 JSDoc 注释
6. **类型测试**：编写类型测试确保类型正确性

## 🔍 调试类型问题

### 1. 查看推断类型

```typescript
// 使用 typeof 查看推断类型
const config = { apiKey: 'test' }
type ConfigType = typeof config // { apiKey: string }

// 使用条件类型调试
type IsString<T> = T extends string ? true : false
type Test = IsString<'hello'> // true
```

### 2. 使用 TypeScript 编译器 API

```typescript
// 在代码中检查类型
function assertType<T>(_value: T): void {}

// 使用示例
const response = await sdk.request('/users')
assertType<APIResponse<User[]>>(response) // 如果类型不匹配会报错
```

通过以上方法，你可以充分利用 TypeScript 的类型系统，获得更好的开发体验和代码质量保证。