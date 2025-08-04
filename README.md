# TypeScript SDK Demo

[![CI/CD Pipeline](https://github.com/username/ts-sdk-demo/workflows/CI/CD%20Pipeline/badge.svg)](https://github.com/username/ts-sdk-demo/actions)
[![codecov](https://codecov.io/gh/username/ts-sdk-demo/branch/main/graph/badge.svg)](https://codecov.io/gh/username/ts-sdk-demo)
[![npm version](https://badge.fury.io/js/ts-sdk-demo.svg)](https://badge.fury.io/js/ts-sdk-demo)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

A modern TypeScript SDK template with multiple entry points, comprehensive testing, and automated CI/CD pipeline.

## ✨ Features

- 🚀 **Modern Build System**: Built with Vite 6.x for lightning-fast development
- 📦 **Multiple Entry Points**: Modular architecture with tree-shakable exports
- 🔧 **Full TypeScript Support**: Complete type definitions and strict type checking
- 📱 **Universal Compatibility**: ES modules, CommonJS, and UMD formats
- 🧪 **Comprehensive Testing**: Vitest with coverage reporting
- 🔍 **Code Quality**: ESLint + Prettier with modern configurations
- 🤖 **Automated CI/CD**: GitHub Actions with multi-node testing
- 📊 **Performance Optimized**: Advanced minification and tree-shaking
- 🛡️ **Type Safety**: Strict TypeScript configuration with latest features

## 项目结构

```
ts-sdk-demo/
├── src/
│   ├── api/                 # API 模块
│   │   ├── UserAPI.ts
│   │   └── index.ts
│   ├── core/                # 核心模块
│   │   ├── SDK.ts
│   │   ├── HttpClient.ts
│   │   └── index.ts
│   ├── types/               # 类型定义
│   │   └── index.ts
│   ├── utils/               # 工具函数
│   │   ├── Logger.ts
│   │   ├── helpers.ts
│   │   └── index.ts
│   └── index.ts             # 主入口
├── dist/                    # 构建输出目录
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## 安装依赖

```bash
npm install
```

## 开发

```bash
npm run dev
```

## 构建

```bash
npm run build
```

构建后会在 `dist` 目录生成以下文件：

- `index.js` / `index.cjs` / `index.min.js` - 主入口
- `utils.js` / `utils.cjs` / `utils.min.js` - 工具模块
- `api.js` / `api.cjs` / `api.min.js` - API 模块
- `*.d.ts` - TypeScript 类型声明文件

## 使用示例

### 浏览器中使用 (UMD)

```html
<script src="https://your-cdn.com/dist/index.min.js"></script>
<script>
  const sdk = new TsSDK.SDK({
    apiKey: 'your-api-key',
    baseURL: 'https://api.example.com'
  })
  
  sdk.healthCheck().then(response => {
    console.log(response)
  })
</script>
```

### ES 模块

```javascript
import SDK from 'ts-sdk-demo'
// 或者
import { SDK, UserAPI } from 'ts-sdk-demo'
import { delay, formatDate } from 'ts-sdk-demo/utils'

const sdk = new SDK({
  apiKey: 'your-api-key',
  baseURL: 'https://api.example.com',
  debug: true
})

// 使用 SDK
const response = await sdk.healthCheck()
console.log(response)

// 使用工具函数
await delay(1000)
const formattedDate = formatDate(new Date())
```

### CommonJS

```javascript
const { SDK } = require('ts-sdk-demo')
const { delay } = require('ts-sdk-demo/utils')

const sdk = new SDK({
  apiKey: 'your-api-key'
})
```

## API 文档

### SDK 类

#### 构造函数

```typescript
const sdk = new SDK(config?: SDKConfig)
```

#### 配置选项

```typescript
interface SDKConfig {
  apiKey?: string      // API 密钥
  baseURL?: string     // 基础 URL
  timeout?: number     // 请求超时时间（毫秒）
  debug?: boolean      // 是否开启调试模式
}
```

#### 方法

- `getConfig()`: 获取当前配置
- `updateConfig(config)`: 更新配置
- `request<T>(endpoint, options)`: 发送 HTTP 请求
- `healthCheck()`: 健康检查

### 工具函数

- `delay(ms)`: 延迟执行
- `deepClone(obj)`: 深度克隆对象
- `formatDate(date, format)`: 格式化日期
- `generateRandomString(length)`: 生成随机字符串
- `isValidEmail(email)`: 验证邮箱格式
- `debounce(func, wait)`: 防抖函数
- `throttle(func, limit)`: 节流函数

## 扩展开发

### 添加新的 API 模块

1. 在 `src/api/` 目录下创建新的 API 类
2. 在 `src/api/index.ts` 中导出新的 API 类
3. 在 `vite.config.ts` 中添加新的入口点
4. 在 `package.json` 的 `exports` 字段中添加新的导出路径

### 添加新的工具函数

1. 在 `src/utils/helpers.ts` 中添加新函数
2. 在 `src/utils/index.ts` 中导出新函数

## 发布到 CDN

构建完成后，将 `dist` 目录中的文件上传到你的 CDN 服务商即可。推荐的文件结构：

```
https://your-cdn.com/
├── dist/
│   ├── index.min.js
│   ├── utils.min.js
│   ├── api.min.js
│   └── *.d.ts
```

## 许可证

MIT