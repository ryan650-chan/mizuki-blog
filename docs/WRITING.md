# 写文章 / 改文章：不用 Git 也能玩

> 一句话原理：你的网站不是"上传"出来的，是 GitHub 上的文件自动生成的。
> 你在网页上改文件 → 点一次绿色按钮 → 一两分钟后网站自己更新。
> **没有"发布"按钮，只有一个 "Commit changes"，它就是发布按钮。**

网站：https://blog.ryan650.cn　仓库：https://github.com/ryan650-chan/mizuki-blog

---

## 一、发一篇新文章（电脑或手机，全程点鼠标）

### 第 1 步：打开文章目录

浏览器登录你的 GitHub，打开：

**https://github.com/ryan650-chan/mizuki-blog/tree/main/src/content/posts**

（记不住就直接访问这个网址，它是固定的，收藏起来。）

### 第 2 步：新建文件

点右上角的 **Add file** → 选 **Create new file**。

### 第 3 步：起文件名

最上面有个输入框，里面灰字是 `name-your-file`，把它**整个删掉**，换成英文文件名，例如：

```
my-new-post.md
```

规矩：英文小写、用减号不用空格、**必须 ` .md ` 结尾**。这个文件名就是网址，将来文章地址是
`https://blog.ryan650.cn/posts/my-new-post/`。

### 第 4 步：粘内容

下面的大输入框里，粘这一段（改掉标题和日期，正文随便写）：

```
---
title: 我的文章标题
published: 2026-12-06
---

这里开始写正文。

## 小标题

普通段落，支持 **加粗**、*斜体*、`代码`、- 列表、> 引用。
```

只有 `title` 和 `published` 这两行是必须的，别的都能省。更多开关（标签、封面、置顶、草稿）看 [文章模板](文章模板.md)。

### 第 5 步：看一眼效果

点输入框上方的 **Preview** 标签页，能看渲染后的样子，不满意切回 **Edit** 继续改。

### 第 6 步：发布（点两下）

页面往下滚到底，点绿色按钮 **Commit changes...**，弹出的小窗口里再点一次绿色 **Commit changes**。

### 第 7 步：等 1~2 分钟

打开 https://blog.ryan650.cn/posts/my-new-post/ （换成你的文件名）就能看到了。

---

## 二、改一篇已经有的文章（三步）

1. 打开 https://github.com/ryan650-chan/mizuki-blog/tree/main/src/content/posts
2. 点那篇文章（比如 `8-5-26.md`）→ 右上角的**铅笔图标 ✏️**（鼠标移上去显示 Edit this file）
3. 改完滚到底 → **Commit changes...** → 再点 **Commit changes**

改错字、换图、加一段，都是这个流程。

---

## 三、往文章里加图片（四步）

1. 打开 **https://github.com/ryan650-chan/mizuki-blog/tree/main/public/images**
2. 点右上 **Add file** → **Upload files**
3. 把图片拖进虚线框（手机上点 "choose your files" 选相册）
4. 滚到底 → **Commit changes...** → **Commit changes**

然后在文章正文里写：

```
![](/images/my-post-1.png)
```

**注意路径**：只写 `/images/文件名`，**不要**写 `public/images/...`，写了就不显示。
图片文件名也建议用英文，比如 `my-post-1.png`。

图片太大（手机原图常常 3~5 MB）会让网站变慢，先在 https://squoosh.app 压一下再传，或者干脆用 `jpg`。

---

## 四、忘记加标签 / 想改日期 / 想先存草稿

都改文章最上面 `---` 和 `---` 之间的那几行：

| 想干什么 | 写法 |
| --- | --- |
| 先存着不发 | `draft: true` |
| 改好要发了 | `draft: false`（或删掉这一行） |
| 置顶 | `pinned: true` |
| 加标签 | `tags: [随笔, 技术]` |
| 加分类 | `category: 杂谈` |
| 改发布日期 | `published: 2026-12-06` ← **只能用减号，不能写 2026/12/06** |

标题里如果有冒号、问号，整行要加引号：`title: "我的：标题"`。

---

## 五、改完网站没变化？

1. 打开 **https://github.com/ryan650-chan/mizuki-blog/actions**（这是"施工队"页面）
2. 看最新一条：**绿勾 ✔** = 成功，再等一分钟刷新网站；**红叉 ✘** = 出错
3. 红叉就点进去，找红色的那行字，通常是这几种：
   - 日期写成了 `2026/12/06`
   - 文件末尾少了 `---` 或者 `---` 只写了两个
   - 文件名忘了 `.md`
   - 标题里有冒号没加引号

改完再点一次 Commit changes 就会重试。

---

## 六、嫌网页麻烦？装个 GitHub Desktop（可选，仍然不用命令行）

适合：一次要传很多图、想用 Typora / VSCode 写长文。

1. 下载 https://desktop.github.com 装好，用你的 GitHub 账号登录
2. 菜单 **File → Clone repository** → 选 `ryan650-chan/mizuki-blog` → 选个文件夹 → Clone
3. 以后就用文件夹里的 `src/content/posts/*.md` 写文章，图片丢进 `public/images/`
4. 想发布时打开 GitHub Desktop：左下角写一句"发新文章" → 点 **Commit to main** → 右上角点 **Push origin**

这两个按钮就等于网页上的 Commit changes。

---

## 七、进阶（等你熟悉了再看，现在可以跳过）

- 命令行一条龙（已经给你写好在仓库里）：

  ```bash
  pnpm post new "标题" --slug my-post
  pnpm post img ./图.png --slug my-post
  pnpm post publish
  ```

- 图形化网页后台：仓库里的 `public/admin/` 是 Sveltia CMS，配好 GitHub OAuth 后访问
  `https://blog.ryan650.cn/admin` 就能像 WordPress 一样写文章。配置步骤见本文件旧版或问我要。
- 想完全脱离 GitHub 界面 → 那是另一套方案（自建后台 + 服务器），成本高，不建议现在弄。

---

## 附：frontmatter 全字段

| 字段 | 说明 |
| --- | --- |
| `title` | 标题（必填） |
| `published` | 发布日期 `YYYY-MM-DD`（必填） |
| `updated` | 更新日期，可选 |
| `description` | 摘要，列表页和搜索引擎用 |
| `image` | 封面图，如 `/images/cover.png` |
| `tags` | 标签数组 `[随笔, 建站]` |
| `category` | 分类，单个词 |
| `draft` | `true` 只在本地可见 |
| `pinned` | `true` 置顶 |
| `comment` | 是否允许评论，默认开 |
| `lang` | 语言，如 `zh-CN`，留空即可 |
| `alias` / `permalink` | 自定义链接，一般不用 |
| `encrypted` / `password` / `passwordHint` | 文章加密 |
