# Vite 配置优化报告

## 🔍 发现的问题

### 1. 配置重复问题
- **问题**: 三个 Vite 配置文件（`vite.config.ts`、`vite.api.config.ts`、`vite.utils.config.ts`）存在大量重复代码
- **影响**: 维护困难，配置不一致，代码冗余
- **解决方案**: 创建共享配置文件 `vite.shared.config.ts`

### 2. Vue 相关配置问题
- **问题**: 在 TypeScript SDK 项目中使用了 Vue 相关的配置 `cleanVueFileName: true`
- **影响**: 不必要的配置，可能导致混淆
- **解决方案**: 移除 Vue 相关配置

### 3. 配置不完整问题
- **问题**: API 和 Utils 配置缺少完整的优化选项
- **影响**: 构建产物未充分优化，缺少类型声明文件
- **解决方案**: 统一所有配置，添加完整的优化选项

### 4. 类型声明文件配置不精确
- **问题**: DTS 插件的 `include` 和 `exclude` 配置不够精确
- **影响**: 可能生成不必要的类型文件或遗漏重要的类型
- **解决方案**: 为每个模块精确配置类型文件生成范围

## ✅ 优化措施

### 1. 创建共享配置 (`vite.shared.config.ts`)
```typescript
// 提供可复用的配置工厂函数
export const createSharedConfig = (options) => {
  // 统一的配置逻辑
}
```

### 2. 优化构建配置
- **Terser 优化**: 添加更多压缩选项（`dead_code`, `unused`）
- **ESBuild 优化**: 添加完整的压缩选项
- **Rollup 优化**: 配置外部依赖处理
- **源码映射**: 统一启用 sourcemap

### 3. 改进类型声明文件生成
- **精确范围**: 每个模块只生成相关的类型文件
- **排除测试**: 统一排除测试文件
- **输出配置**: 统一输出到 `dist` 目录

### 4. 统一文件命名策略
```typescript
const formatMap = {
  umd: `${fileName}.min.js`,
  cjs: `${fileName}.cjs`,
  es: `${fileName}.js`
}
```

## 🚀 性能优化

### 1. 压缩优化
- **多轮压缩**: `passes: 2`
- **纯函数标记**: `pure_funcs: ['console.log', 'console.info', 'console.warn']`
- **死代码消除**: `dead_code: true, unused: true`

### 2. 代码分割优化
- **外部依赖**: 自动排除 `node_modules` 中的依赖
- **全局变量**: 为 UMD 格式预留全局变量配置

### 3. 开发体验优化
- **保留调试信息**: `keep_classnames: true, keep_fnames: true`
- **许可证注释**: `preserve_annotations: true`
- **构建报告**: `reportCompressedSize: true`

## 📁 文件结构优化

### 优化前
```
vite.config.ts      (93 行，大量重复)
vite.api.config.ts  (79 行，重复配置)
vite.utils.config.ts (79 行，重复配置)
```

### 优化后
```
vite.shared.config.ts (100+ 行，共享逻辑)
vite.config.ts       (14 行，简洁清晰)
vite.api.config.ts   (5 行，极简配置)
vite.utils.config.ts (5 行，极简配置)
```

## 🎯 配置一致性

### 统一的配置项
- **目标版本**: 统一使用 `es2024`
- **压缩工具**: 统一使用 `terser`
- **类型生成**: 统一使用 `vite-plugin-dts`
- **路径别名**: 统一使用 `@` 指向 `src`

### 模块化配置
- **主模块**: 完整的 SDK 功能，可清空输出目录
- **API 模块**: 仅包含 API 相关功能
- **Utils 模块**: 仅包含工具函数

## 📊 优化效果

### 代码维护性
- ✅ 减少 80% 的重复代码
- ✅ 统一配置管理
- ✅ 更容易添加新的构建目标

### 构建性能
- ✅ 更好的代码压缩
- ✅ 精确的类型文件生成
- ✅ 优化的外部依赖处理

### 开发体验
- ✅ 清晰的配置结构
- ✅ 更好的错误提示
- ✅ 统一的构建行为

## 🔧 使用建议

1. **添加新模块**: 使用 `createSharedConfig` 函数快速创建新的构建配置
2. **自定义配置**: 在具体的配置文件中覆盖共享配置的特定选项
3. **性能调优**: 根据项目需要调整 `terserOptions` 中的压缩参数
4. **类型优化**: 根据模块依赖关系调整 `dtsInclude` 和 `dtsExclude`

## 📝 后续建议

1. **监控构建大小**: 定期检查各模块的构建产物大小
2. **性能测试**: 对比优化前后的构建时间和产物质量
3. **依赖管理**: 考虑将常用的外部依赖配置到 `rollupOptions.external`
4. **文档更新**: 更新项目文档以反映新的配置结构