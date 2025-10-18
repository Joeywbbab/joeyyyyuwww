# Joey's Personal Website

AI architect | build what I care about, think what I observe

## 🚀 Live Site

Visit: [https://joeywan83658250.github.io/joey-personal-site](https://joeywan83658250.github.io/joey-personal-site)

## 📋 Features

- **Modern Design**: Clean, responsive layout with dark/light mode
- **Global Search**: Search across all content (blog, projects, archive)
- **Blog System**: Categorized posts with tags and filtering
- **Project Showcase**: Products and videos with descriptions
- **Archive**: Latest thoughts and ideas
- **SEO Optimized**: Meta tags, Open Graph, Twitter Cards, structured data
- **Performance**: Image lazy loading, optimized builds

## 🛠️ Tech Stack

- **Framework**: Next.js 14 with TypeScript
- **Styling**: Tailwind CSS + shadcn/ui components
- **Icons**: Lucide React
- **Deployment**: GitHub Pages with GitHub Actions

## 🏃‍♂️ Local Development

1. **Clone the repository**
   ```bash
   git clone https://github.com/joeywan83658250/joey-personal-site.git
   cd joey-personal-site
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:3000
   ```

## 📝 Content Management

### Adding Blog Posts
Edit the `POSTS` array in `joey_personal_site_react_shadcn.jsx`:

```javascript
{
  id: "unique-id",
  title: "Your Post Title",
  type: "blog", // or "note"
  date: new Date().toISOString(),
  tags: ["AI", "Development"],
  excerpt: "Brief description...",
  url: "/posts/your-post-slug",
  category: "ai", // one of CATEGORIES ids
  imageUrl: "/images/your-image.jpg", // optional
}
```

### Adding Projects
Edit the `PROJECTS` object in the same file:

```javascript
products: [
  {
    id: "project-id",
    title: "Project Name",
    description: "Project description...",
    cta: { label: "Learn more", href: "/projects/project-slug" },
    updatedAt: new Date().toISOString(),
  }
]
```

### Adding Archive Entries
Edit the `ARCHIVE_PRESET` array:

```javascript
{
  id: "archive-id",
  title: "Entry Title", // optional
  date: new Date().toISOString(),
  summary: "Brief summary...", // optional
  content: "Full content here...",
}
```

## 🚀 Deployment

The site automatically deploys to GitHub Pages when you push to the `main` branch.

### Manual Deployment
```bash
npm run build
npm run export
```

## 📁 Project Structure

```
joey-personal-site/
├── .github/workflows/     # GitHub Actions
├── components/ui/          # shadcn/ui components
├── public/                # Static assets
│   ├── avatar.jpg         # Profile picture
│   └── images/            # Blog post images
├── joey_personal_site_react_shadcn.jsx  # Main component
├── package.json           # Dependencies
├── next.config.js         # Next.js config
├── tailwind.config.js     # Tailwind config
└── tsconfig.json          # TypeScript config
```

## 🎨 Customization

### Profile Information
Update the `PROFILE` object:
```javascript
const PROFILE = {
  name: "Your Name",
  bio: "Your bio here",
  avatarUrl: "/avatar.jpg",
};
```

### Contact Links
Update the `CONTACTS` array with your social links:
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
  // ... more contacts
];
```

### Categories
Modify the `CATEGORIES` array to match your content:
```javascript
const CATEGORIES: Category[] = [
  { id: "ai", label: "AI" },
  { id: "web-dev", label: "Web Development" },
  // ... your categories
];
```

## 📧 Contact

- **Email**: joeybab5207@gmail.com
- **X/Twitter**: [@JoeyWan83658250](https://x.com/JoeyWan83658250)

## 📄 License

MIT License - feel free to use this template for your own personal site!

---

Built with ❤️ using Next.js, Tailwind CSS, and shadcn/ui
