# Rosa's Corner

一个基于 React、Vite、Tailwind CSS 的个人网站，包含个人介绍、投资思考、书影音/播客、旅行和兴趣页面。

## 本地运行

```bash
npm install
npm run dev
```

## 生产构建

```bash
npm run build
npm run preview
```

## 发布方式

### 推荐：Vercel + GitHub

1. 把这个 `app` 目录推到 GitHub 仓库。
2. 在 Vercel 选择 `Import Git Repository`。
3. Build Command 使用 `npm run build`。
4. Output Directory 使用 `dist`。
5. 每次 push 到 GitHub 后，Vercel 自动发布。

Vercel 对自定义域名、React Router 刷新、预览链接都更友好，适合作为个人网站长期方案。

### 备选：GitHub Pages

仓库已经包含 `.github/workflows/deploy-pages.yml`。推到 GitHub 后：

1. 进入仓库 `Settings -> Pages`。
2. Source 选择 `GitHub Actions`。
3. 推送 `main` 分支后自动构建并发布。

## 绑定自己的域名

如果使用 Vercel：

1. 进入项目 `Settings -> Domains`。
2. 添加你的域名，例如 `yourdomain.com`。
3. 按 Vercel 给出的记录，到域名服务商后台添加 DNS。

如果使用 GitHub Pages：

1. 进入仓库 `Settings -> Pages -> Custom domain`。
2. 填入你的域名。
3. 按 GitHub 提示在域名服务商后台添加 DNS。

## 内容维护

目前文章内容存放在 `src/data/` 下：

- `src/data/thoughts.ts`：投资思考、行业观察、碎碎念
- `src/data/books.ts`：书籍、播客、课程
- `src/data/travel.ts`：旅行地图
- `src/data/hobbies.ts`：兴趣爱好
- `src/data/articles.ts`：主页文章和评论模拟数据

更详细的维护流程见 `docs/content-workflow.md`。

## 注意

当前评论功能是前端模拟数据，不会真正保存到服务器。正式上线后如需评论区，建议接入 Giscus、Utterances、Supabase 或其他后端服务。
