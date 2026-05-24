# 内容维护工作流

这个网站目前是静态 React 网站，内容写在代码仓库里。最稳的维护方式是：在 GitHub 修改内容文件，保存后自动部署。

## 日常更新文章

1. 打开 `src/data/thoughts.ts` 或 `src/data/articles.ts`。
2. 在数组最前面复制一篇旧文章，改 `id`、`title`、`date`、`category`、`summary`、`content`、`tags`。
3. 如果有封面图，把图片上传到 `public/images/articles/`，然后在文章里写：

```ts
coverImage: '/images/articles/your-image.jpg'
```

4. Commit 到 `main` 分支。
5. GitHub Pages 或 Vercel 会自动重新构建，通常 1-3 分钟生效。

## 如果想要真正的后台上传

静态 GitHub Pages 不能直接提供后台登录、图片上传和评论数据库。比较适合你的三种路线：

1. **GitHub 网页编辑**：最简单，零后端，适合个人博客早期维护。
2. **Notion 作为 CMS**：你在 Notion 写文章，网站读取 Notion 数据库；适合非技术维护，但建议部署到 Vercel。
3. **Decap CMS / TinaCMS**：有 `/admin` 后台，内容回写 GitHub；体验像 CMS，但配置 OAuth 会比第一种复杂。

建议先用第 1 种上线，等文章数量稳定后再升级到 Notion 或 TinaCMS。

## 评论功能提醒

现在代码里的评论是前端内存模拟，刷新页面就会丢失，也不会真正审核入库。上线后如果要开放评论，建议接入 Giscus、Utterances、Supabase 或 Notion 表单。
