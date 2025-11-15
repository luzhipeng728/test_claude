# macOS Web - Web版macOS操作系统

一个完整的macOS风格的Web操作系统模拟器，使用纯HTML、CSS和JavaScript实现。

## 功能特性

### 🖥️ 系统界面
- ✅ 完整的macOS风格菜单栏
- ✅ 动态时间显示
- ✅ 可交互的Dock栏，带有放大动画效果
- ✅ 精美的桌面背景（支持更换）
- ✅ 桌面图标和右键菜单

### 🪟 窗口管理
- ✅ 完整的窗口系统（拖动、调整大小、最小化、最大化、关闭）
- ✅ macOS风格的窗口标题栏和控制按钮
- ✅ 毛玻璃（Frosted Glass）效果
- ✅ 窗口焦点管理和层级控制
- ✅ 流畅的打开/关闭动画

### 📱 内置应用

#### 1. Finder（访达）
- 侧边栏导航
- 文件和文件夹展示
- macOS风格的文件图标
- 文件浏览功能

#### 2. Safari（浏览器）
- 地址栏
- 前进/后退按钮
- macOS Safari风格界面
- 欢迎页面

#### 3. Terminal（终端）
- 完整的终端模拟器
- 支持基本命令：
  - `help` - 显示帮助信息
  - `clear` - 清空终端
  - `date` - 显示当前日期时间
  - `echo` - 回显文本
  - `ls` - 列出文件
  - `pwd` - 显示当前路径
  - `whoami` - 显示当前用户
- macOS终端风格（深色主题，绿色文本）

#### 4. 系统设置
- 外观设置（浅色/深色/自动）
- 强调色选择
- 侧边栏图标大小调整
- macOS Ventura风格界面

### 🎨 视觉效果
- 完整的macOS Big Sur/Ventura设计语言
- 毛玻璃背景效果（backdrop-filter）
- 流畅的动画和过渡效果
- Dock栏放大动画
- 窗口阴影和圆角
- 渐变背景壁纸

### 🖱️ 交互功能
- 桌面右键菜单
- 更换桌面背景
- Dock应用点击打开
- 桌面图标双击打开
- 完整的窗口拖拽和调整大小

## 文件结构

```
macos-web/
├── index.html          # 主HTML文件
├── styles.css          # 样式表（macOS视觉风格）
├── script.js           # JavaScript逻辑（窗口管理、应用功能）
└── README.md          # 项目说明文档
```

## 使用方法

### 方法1：直接打开
1. 下载项目文件
2. 在浏览器中打开 `index.html` 文件
3. 享受macOS Web体验！

### 方法2：本地服务器（推荐）
```bash
# 使用Python 3
cd macos-web
python3 -m http.server 8000

# 或使用Node.js的http-server
npx http-server -p 8000
```

然后在浏览器访问：`http://localhost:8000`

## 操作指南

### 基本操作
- **打开应用**：点击Dock栏的应用图标，或双击桌面图标
- **关闭窗口**：点击窗口左上角的红色按钮
- **最小化窗口**：点击黄色按钮
- **最大化窗口**：点击绿色按钮
- **移动窗口**：拖动标题栏
- **调整窗口大小**：拖动窗口右侧或底部边缘
- **右键菜单**：在桌面空白处右击
- **更换壁纸**：右键菜单 → 更改桌面背景

### Dock栏
- 鼠标悬停在应用图标上会显示放大效果
- 点击图标打开相应应用
- 正在运行的应用图标下方会显示小圆点

### 终端使用
1. 点击Dock中的终端图标
2. 输入命令后按Enter执行
3. 输入 `help` 查看可用命令

## 技术特性

### 前端技术
- 纯原生HTML5、CSS3、JavaScript（无框架依赖）
- CSS Grid和Flexbox布局
- CSS变量和自定义属性
- CSS backdrop-filter毛玻璃效果
- ES6+ JavaScript特性

### 浏览器兼容性
- Chrome/Edge 90+（推荐）
- Firefox 88+
- Safari 14+

**注意**：backdrop-filter效果在某些浏览器可能需要启用实验性功能。

### 性能优化
- 高效的事件委托
- CSS硬件加速动画
- 最小化DOM操作
- 合理的z-index管理

## 已实现功能清单

✅ 菜单栏（Menu Bar）
✅ Dock栏及动画效果
✅ 窗口管理系统
✅ Finder应用
✅ Safari应用
✅ Terminal应用
✅ 系统设置应用
✅ 桌面图标
✅ 右键菜单
✅ 更换壁纸
✅ 时间显示

## 未来计划

🔲 更多应用（邮件、日历、音乐等）
🔲 文件系统持久化（LocalStorage）
🔲 应用间拖放功能
🔲 Spotlight搜索
🔲 应用切换器（Cmd+Tab）
🔲 通知中心
🔲 控制中心
🔲 深色模式切换
🔲 多桌面支持（Mission Control）
🔲 音效系统

## 自定义开发

### 添加新应用
在 `script.js` 的 `openApp` 方法中添加新的case：

```javascript
case 'myapp':
    windowTitle = '我的应用';
    windowClass = 'myapp-window';
    windowContent = this.createMyAppContent();
    break;
```

然后创建对应的内容生成方法：

```javascript
createMyAppContent() {
    return `
        <div>
            <!-- 你的应用HTML -->
        </div>
    `;
}
```

### 添加Dock图标
在 `index.html` 的Dock部分添加：

```html
<div class="dock-item" data-app="myapp" title="我的应用">
    <div class="dock-icon">
        <!-- SVG图标 -->
    </div>
    <div class="dock-label">我的应用</div>
</div>
```

## 许可证

MIT License - 可自由使用、修改和分发

## 贡献

欢迎提交Issue和Pull Request！

## 致谢

灵感来源于macOS操作系统的优秀设计。

---

**注意**：这是一个教育和演示项目，不是真正的操作系统。所有功能都在浏览器环境中模拟实现。
