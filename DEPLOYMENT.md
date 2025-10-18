# 🚀 GitHub Pages 部署指南

## 快速开始

### 1. 创建 GitHub 仓库
1. 在 GitHub 上创建一个新仓库，命名为 `joey-personal-site`
2. 将代码推送到仓库：
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/joeywan83658250/joey-personal-site.git
   git push -u origin main
   ```

### 2. 启用 GitHub Pages
1. 进入仓库的 **Settings** 页面
2. 滚动到 **Pages** 部分
3. 在 **Source** 下选择 **GitHub Actions**
4. GitHub Actions 会自动检测到 `.github/workflows/deploy.yml` 文件并开始部署

### 3. 访问网站
部署完成后，你的网站将在以下地址可用：
```
https://joeywan83658250.github.io/joey-personal-site
```

## 📝 更新内容

### 添加新博客文章
编辑 `joey_personal_site_react_shadcn.jsx` 文件中的 `POSTS` 数组：

```javascript
{
  id: "unique-id",
  title: "文章标题",
  type: "blog", // 或 "note"
  date: new Date().toISOString(),
  tags: ["标签1", "标签2"],
  excerpt: "文章摘要...",
  url: "/posts/文章链接",
  category: "ai", // 分类ID
  imageUrl: "/images/图片.jpg", // 可选
}
```

### 添加新项目
编辑 `PROJECTS` 对象：

```javascript
products: [
  {
    id: "project-id",
    title: "项目名称",
    description: "项目描述...",
    cta: { label: "了解更多", href: "/projects/项目链接" },
    updatedAt: new Date().toISOString(),
  }
]
```

### 更新个人信息
修改 `PROFILE` 对象：

```javascript
const PROFILE = {
  name: "你的名字",
  bio: "你的个人介绍",
  avatarUrl: "/avatar.jpg",
};
```

### 更新联系方式
修改 `CONTACTS` 数组：

```javascript
const CONTACTS = [
  {
    id: 'email',
    title: 'EMAIL',
    subtitle: 'your-email@example.com',
    href: 'mailto:your-email@example.com',
    tone: 'white',
    icon: '📧',
  },
  // ... 更多联系方式
];
```

## 🖼️ 添加图片

1. 将图片文件放入 `public/images/` 目录
2. 在内容中引用：`imageUrl: "/images/your-image.jpg"`

### 头像设置
1. 将头像图片命名为 `avatar.jpg` 放入 `public/` 目录
2. 确保图片尺寸为正方形（推荐 400x400px）

## 🔧 本地开发

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 导出静态文件
npm run export
```

## 📁 项目结构

```
joey-personal-site/
├── .github/workflows/     # GitHub Actions 部署配置
├── app/                   # Next.js App Router
├── components/ui/         # shadcn/ui 组件
├── lib/                  # 工具函数
├── public/               # 静态资源
│   ├── avatar.jpg        # 头像
│   ├── images/           # 博客图片
│   └── rss.xml           # RSS 订阅
├── joey_personal_site_react_shadcn.jsx  # 主组件
├── package.json          # 依赖配置
├── next.config.js        # Next.js 配置
├── tailwind.config.js    # Tailwind CSS 配置
└── tsconfig.json         # TypeScript 配置
```

## 🎨 自定义样式

### 修改主题颜色
编辑 `globals.css` 文件中的 CSS 变量：

```css
:root {
  --primary: 222.2 47.4% 11.2%;
  --secondary: 210 40% 96%;
  /* ... 更多颜色变量 */
}
```

### 添加自定义 CSS
在 `globals.css` 文件中添加：

```css
@layer components {
  .your-custom-class {
    /* 你的样式 */
  }
}
```

## 🚨 常见问题

### 部署失败
1. 检查 GitHub Actions 日志
2. 确保所有依赖都已安装
3. 检查 `next.config.js` 配置

### 图片不显示
1. 确保图片路径正确
2. 检查图片是否在 `public/` 目录下
3. 验证图片文件名大小写

### 样式问题
1. 运行 `npm run build` 检查构建错误
2. 确保 Tailwind CSS 配置正确
3. 检查组件导入路径

## 📞 支持

如果遇到问题，可以：
1. 查看 GitHub Issues
2. 发送邮件到 joeybab5207@gmail.com
3. 在 X/Twitter 上联系 @JoeyWan83658250

---

Happy coding! 🎉
