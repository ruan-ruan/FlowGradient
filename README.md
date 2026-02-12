# FlowGradient
让每个网站都拥有灵动的生命之光

## 简介
FlowGradient 是一个轻量级的前端 npm 插件，只需一行代码，就能为任意元素添加流动的动态渐变背景。它无需依赖、兼容所有框架、效果惊艳，非常适合在社交媒体上展示短视频，具备天然爆款基因。

## 特性
- 🎨 **视觉冲击力**：流动的动态渐变效果，让网站瞬间提升质感
- 🚀 **零门槛使用**：只需一行代码，即可快速集成
- 🌍 **兼容所有框架**：支持原生 JavaScript、React、Vue、Angular 等所有前端框架
- 📦 **轻量无依赖**：核心代码仅 2KB，无任何外部依赖
- 🎯 **高度可定制**：支持自定义颜色、动画时长、角度等参数
- 🔥 **病毒式传播潜力**：效果惊艳，非常适合在社交媒体上展示

## 安装

### NPM
```bash
npm install flow-gradient
```

### Yarn
```bash
yarn add flow-gradient
```

### CDN
```html
<script src="https://unpkg.com/flow-gradient@1.0.0/dist/flow-gradient.min.js"></script>
```

## 使用方法

### 1. 基本用法
```javascript
// 引入插件
import FlowGradient from 'flow-gradient';

// 初始化
new FlowGradient('#element');
```

### 2. 自定义配置
```javascript
new FlowGradient('#element', {
  colors: ['#ff6b6b', '#4ecdc4', '#45b7d1', '#f9ca24'], // 渐变颜色数组
  duration: 8, // 动画时长（秒）
  angle: 45, // 渐变角度
  ease: 'linear' // 动画缓动函数
});
```

### 3. 框架集成示例

#### React
```jsx
import React, { useEffect, useRef } from 'react';
import FlowGradient from 'flow-gradient';

const MyComponent = () => {
  const ref = useRef(null);

  useEffect(() => {
    new FlowGradient(ref.current, {
      colors: ['#ff6b6b', '#4ecdc4', '#45b7d1', '#f9ca24'],
      duration: 8
    });
  }, []);

  return <div ref={ref} style={{ width: '100%', height: '300px' }}>Hello FlowGradient</div>;
};

export default MyComponent;
```

#### Vue
```vue
<template>
  <div ref="gradientRef" style="width: 100%; height: 300px;">Hello FlowGradient</div>
</template>

<script>
import FlowGradient from 'flow-gradient';

export default {
  mounted() {
    new FlowGradient(this.$refs.gradientRef, {
      colors: ['#ff6b6b', '#4ecdc4', '#45b7d1', '#f9ca24'],
      duration: 8
    });
  }
};
</script>
```

## 配置选项

| 选项 | 类型 | 默认值 | 描述 |
|------|------|--------|------|
| colors | Array | ['#ff6b6b', '#4ecdc4', '#45b7d1', '#f9ca24'] | 渐变颜色数组 |
| duration | Number | 8 | 动画时长（秒） |
| angle | Number | 45 | 渐变角度（度） |
| ease | String | 'linear' | 动画缓动函数 |

## 方法

| 方法 | 描述 |
|------|------|
| startAnimation() | 开始动画 |
| stopAnimation() | 停止动画 |
| updateOptions(options) | 更新配置选项 |

## 示例

查看 `example.html` 文件，了解更多使用示例。

## 浏览器支持
- Chrome
- Firefox
- Safari
- Edge
- IE 11+

## 许可证
MIT

## 贡献
欢迎提交 Issue 和 Pull Request！

## 鸣谢
FlowGradient 灵感来源于自然界的流动色彩，希望能为您的网站增添一份灵动的生命之光。
