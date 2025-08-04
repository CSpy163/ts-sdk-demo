# TypeScript SDK Demo

一个基于 TypeScript 的多模块 SDK 项目，包含 3D 图形和图表可视化两个独立模块。

## 📁 项目结构

```
ts-sdk-demo/
├── src/
│   ├── 3d/                    # 3D 模块源码
│   │   ├── Scene3D.ts         # 3D 场景管理类
│   │   ├── Utils3D.ts         # 3D 工具函数
│   │   └── index.ts           # 3D 模块入口
│   └── charts/                # 图表模块源码
│       ├── ChartManager.ts    # 图表管理类
│       ├── ChartTemplates.ts  # 图表模板
│       └── index.ts           # 图表模块入口
├── dist/                      # 构建输出目录
│   ├── 3d/                    # 3D 模块构建产物
│   │   ├── 3d.js             # ES 模块格式
│   │   ├── 3d.cjs            # CommonJS 格式
│   │   ├── 3d.min.js         # UMD 压缩格式
│   │   └── *.d.ts            # TypeScript 类型声明
│   └── charts/                # 图表模块构建产物
│       ├── charts.js         # ES 模块格式
│       ├── charts.cjs        # CommonJS 格式
│       ├── charts.min.js     # UMD 压缩格式
│       └── *.d.ts            # TypeScript 类型声明
├── vite.3d.config.ts         # 3D 模块构建配置
├── vite.charts.config.ts     # 图表模块构建配置
├── package.json              # 项目配置和依赖
├── tsconfig.json             # TypeScript 配置
└── example.html              # 使用示例页面
```

## 🔧 构建逻辑

### 模块化构建策略

本项目采用**分离式构建**策略，将 3D 和图表功能拆分为两个独立的 SDK 模块：

1. **独立配置文件**：每个模块都有自己的 Vite 配置文件
   - `vite.3d.config.ts` - 配置 3D 模块的构建
   - `vite.charts.config.ts` - 配置图表模块的构建

2. **分离的输出目录**：避免构建产物相互覆盖
   - 3D 模块输出到 `dist/3d/`
   - 图表模块输出到 `dist/charts/`

3. **多格式支持**：每个模块都支持多种模块格式
   - **ES Modules** (`.js`) - 现代浏览器和打包工具
   - **CommonJS** (`.cjs`) - Node.js 环境
   - **UMD** (`.min.js`) - 浏览器直接引用

4. **类型声明生成**：使用 `vite-plugin-dts` 自动生成 TypeScript 类型声明文件

### 构建命令

```bash
# 安装依赖
npm install

# 构建所有模块
npm run build

# 单独构建 3D 模块
npm run build:3d

# 单独构建图表模块
npm run build:charts

# 类型检查
npm run type-check

# 清理构建产物
npm run clean
```

## 📦 SDK 模块介绍

### 🎮 3D SDK (基于 Three.js)

**功能特性：**
- 3D 场景创建和管理
- 几何体生成和操作
- 材质和光照系统
- 动画和交互控制
- 轨道相机控制

**核心类：**
- `Scene3D` - 3D 场景管理器，提供场景初始化、渲染循环、对象管理等功能
- `Utils3D` - 3D 工具函数集，包含几何体创建、材质生成、动画辅助等实用方法

**使用示例：**
```javascript
// ES Modules
import { Scene3D, Utils3D } from 'ts-sdk-demo/3d';

// UMD (浏览器)
// <script src="./dist/3d/3d.min.js"></script>
// const { Scene3D, Utils3D } = SDK3D;

const scene = new Scene3D(container);
const geometry = Utils3D.createBoxGeometry(1, 1, 1);
```

### 📊 Charts SDK (基于 ECharts)

**功能特性：**
- 多种图表类型支持（折线图、柱状图、饼图、仪表盘等）
- 图表模板和主题系统
- 数据更新和动画效果
- 响应式设计支持
- 图表导出功能

**核心类：**
- `ChartManager` - 图表管理器，提供图表实例创建、配置管理、事件处理等功能
- `ChartTemplates` - 图表模板库，包含常用图表类型的预设配置和样式

**使用示例：**
```javascript
// ES Modules
import { ChartManager, ChartTemplates } from 'ts-sdk-demo/charts';

// UMD (浏览器)
// <script src="./dist/charts/charts.min.js"></script>
// const { ChartManager, ChartTemplates } = SDKCharts;

const chartManager = new ChartManager(container);
const option = ChartTemplates.createLineChart(data, 'Sales Trend');
chartManager.setOption(option);
```

## 🚀 快速开始

1. **克隆项目**
   ```bash
   git clone <repository-url>
   cd ts-sdk-demo
   ```

2. **安装依赖**
   ```bash
   npm install
   ```

3. **构建项目**
   ```bash
   npm run build
   ```

4. **查看示例**
   ```bash
   # 启动本地服务器
   python -m http.server 8000
   # 或使用 Node.js
   npx serve .
   
   # 在浏览器中打开
   http://localhost:8000/example.html
   ```

## 🛠️ 开发说明

### 技术栈
- **TypeScript** - 类型安全的 JavaScript 超集
- **Vite** - 现代化的构建工具
- **Three.js** - 3D 图形库
- **ECharts** - 数据可视化图表库
- **ESLint + Prettier** - 代码质量和格式化工具

### 包导出配置

项目在 `package.json` 中配置了模块导出：

```json
{
  "exports": {
    "./3d": {
      "types": "./dist/3d/index.d.ts",
      "import": "./dist/3d/3d.js",
      "require": "./dist/3d/3d.cjs"
    },
    "./charts": {
      "types": "./dist/charts/index.d.ts",
      "import": "./dist/charts/charts.js",
      "require": "./dist/charts/charts.cjs"
    }
  }
}
```

这样可以支持按需导入：
```javascript
// 只导入 3D 模块
import { Scene3D } from 'ts-sdk-demo/3d';

// 只导入图表模块
import { ChartManager } from 'ts-sdk-demo/charts';
```

## 📄 许可证

MIT License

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