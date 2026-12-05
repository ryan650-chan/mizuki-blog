#!/usr/bin/env node
/**
 * Mizuki 写作助手 —— 一条命令完成「新建文章 / 处理图片 / 发布上线」
 *
 * 用法：
 *   node scripts/post.mjs new "文章标题" [--slug english-name] [--tags 随笔,建站] [--category 杂谈] [--draft]
 *   node scripts/post.mjs list
 *   node scripts/post.mjs img <图片1> [图片2 ...] --slug 文章名
 *   node scripts/post.mjs publish [-m "提交说明"]
 *
 * 也支持 npm/pnpm 脚本：
 *   pnpm post new "标题"
 *   pnpm post publish
 */
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const POSTS_DIR = path.join(ROOT, "src/content/posts");
const IMAGES_DIR = path.join(ROOT, "public/images");

const C = {
	reset: "\x1b[0m",
	dim: "\x1b[2m",
	bold: "\x1b[1m",
	green: "\x1b[32m",
	yellow: "\x1b[33m",
	cyan: "\x1b[36m",
	red: "\x1b[31m",
};

const say = (s = "") => console.log(s);
const ok = (s) => say(`${C.green}✔${C.reset} ${s}`);
const warn = (s) => say(`${C.yellow}!${C.reset} ${s}`);
const bad = (s) => {
	say(`${C.red}✖${C.reset} ${s}`);
	process.exit(1);
};

/* ---------------- 工具函数 ---------------- */

function parseArgs(argv) {
	const flags = { _: [] };
	for (let i = 0; i < argv.length; i++) {
		const a = argv[i];
		if (a.startsWith("--")) {
			const key = a.slice(2);
			const next = argv[i + 1];
			if (next === undefined || next.startsWith("--")) {
				flags[key] = true;
			} else {
				flags[key] = next;
				i++;
			}
		} else if (a.startsWith("-") && a.length === 2) {
			const key = a.slice(1);
			const next = argv[i + 1];
			if (next === undefined || next.startsWith("-")) {
				flags[key] = true;
			} else {
				flags[key] = next;
				i++;
			}
		} else {
			flags._.push(a);
		}
	}
	return flags;
}

function today() {
	const d = new Date();
	const p = (n) => String(n).padStart(2, "0");
	return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

function nowStamp() {
	const d = new Date();
	const p = (n) => String(n).padStart(2, "0");
	return `${today()} ${p(d.getHours())}:${p(d.getMinutes())}`;
}

/** 标题转文件名：保留中文、字母、数字，其余转连字符 */
function slugify(title) {
	return title
		.trim()
		.toLowerCase()
		.replace(/['"“”‘’]/g, "")
		.replace(/[\s_]+/g, "-")
		.replace(/[^\p{Script=Han}a-z0-9-]/gu, "-")
		.replace(/-{2,}/g, "-")
		.replace(/^-|-$/g, "")
		.slice(0, 80);
}

function yamlStr(v) {
	return `"${String(v).replace(/\\/g, "\\\\").replace(/"/g, '\\"')}"`;
}

function readFrontMatter(file) {
	const text = fs.readFileSync(file, "utf8");
	const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
	const data = {};
	if (!m) return data;
	for (const line of m[1].split(/\r?\n/)) {
		const mm = line.match(/^([A-Za-z_][\w]*):\s*(.*)$/);
		if (mm) data[mm[1]] = mm[2].replace(/^["']|["']$/g, "").trim();
	}
	return data;
}

function git(args, opts = {}) {
	return execFileSync("git", args, {
		cwd: ROOT,
		encoding: "utf8",
		stdio: opts.inherit ? "inherit" : ["ignore", "pipe", "pipe"],
	});
}

/* ---------------- new ---------------- */

function cmdNew(argv) {
	const flags = parseArgs(argv);
	const title = flags._.join(" ").trim();
	if (!title) {
		bad('缺少标题。用法：pnpm post new "我的新文章" [--slug my-post] [--tags 随笔,技术] [--category 杂谈]');
	}

	const slug = (flags.slug && String(flags.slug)) || slugify(title);
	if (!slug) bad("无法从标题生成文件名，请用 --slug 指定一个英文名。");
	if (/[^\x00-\x7F]/.test(slug) && !flags.slug) {
		warn(`文件名含中文（${slug}.md），文章链接会变成百分号编码。`);
		say(`${C.dim}   建议改成英文：pnpm post new "${title}" --slug my-english-name${C.reset}`);
	}

	const fileName = `${slug}.md`;
	const fullPath = path.join(POSTS_DIR, fileName);
	if (fs.existsSync(fullPath)) bad(`文件已存在：src/content/posts/${fileName}`);

	const tags = flags.tags
		? String(flags.tags)
				.split(/[,，]/)
				.map((t) => t.trim())
				.filter(Boolean)
		: [];
	const category = flags.category ? String(flags.category) : "";
	const draft = flags.draft ? "true" : "false";

	const body = `---
title: ${yamlStr(title)}
published: ${today()}
description: ""
image: ""
tags: [${tags.map((t) => yamlStr(t)).join(", ")}]
category: ${category ? yamlStr(category) : ""}
draft: ${draft}
lang: ""
---

在这里开始写正文，支持 Markdown。

## 小标题

正常段落。
`;

	fs.mkdirSync(path.dirname(fullPath), { recursive: true });
	fs.writeFileSync(fullPath, body, "utf8");

	ok(`已创建 ${C.bold}src/content/posts/${fileName}${C.reset}`);
	say(`  标题：${title}`);
	say(`  日期：${today()}${flags.draft ? "  （草稿，不会出现在线上）" : ""}`);
	say("");
	say(`${C.cyan}下一步：${C.reset}`);
	say(`  1. 打开文件写内容：code src/content/posts/${fileName}`);
	say(`  2. 本地预览：      pnpm dev   →  http://localhost:4321`);
	say(`  3. 发布上线：      pnpm post publish`);
}

/* ---------------- list ---------------- */

function cmdList() {
	const files = fs
		.readdirSync(POSTS_DIR)
		.filter((f) => /\.(md|mdx)$/i.test(f))
		.map((f) => ({
			file: f,
			...readFrontMatter(path.join(POSTS_DIR, f)),
		}))
		.sort((a, b) => String(b.published).localeCompare(String(a.published)));

	if (!files.length) {
		warn("还没有文章。用 pnpm post new \"标题\" 创建第一篇。");
		return;
	}

	say(`${C.bold}共 ${files.length} 篇${C.reset}  ${C.dim}（按发布时间倒序）${C.reset}\n`);
	for (const p of files) {
		const draft = String(p.draft) === "true" ? `${C.yellow}[草稿]${C.reset} ` : "";
		const tags = String(p.tags || "").replace(/^\[|\]$/g, "");
		say(
			`${draft}${C.cyan}${p.published || "----------"}${C.reset}  ${p.title || p.file}`,
		);
		say(`${C.dim}   src/content/posts/${p.file}${tags ? `   标签: ${tags}` : ""}${C.reset}`);
	}
}

/* ---------------- img ---------------- */

async function cmdImg(argv) {
	const flags = parseArgs(argv);
	let slug = flags.slug ? String(flags.slug) : "";
	const inputs = flags._
		.map((p) => path.resolve(process.cwd(), p))
		.filter((p) => fs.existsSync(p));

	if (!inputs.length) {
		bad("请给出图片路径。用法：pnpm post img ./a.png ./b.jpg --slug 文章名");
	}
	if (!slug) {
		slug = slugify(path.basename(inputs[0], path.extname(inputs[0])));
		warn(`未指定 --slug，使用 ${slug}`);
	}

	const destDir = path.join(IMAGES_DIR, slug);
	fs.mkdirSync(destDir, { recursive: true });

	let sharp = null;
	try {
		sharp = (await import("sharp")).default;
	} catch {
		warn("未安装 sharp，将直接复制原图（建议先 pnpm install）");
	}

	const snippets = [];
	for (const src of inputs) {
		const ext = path.extname(src).toLowerCase();
		const base = path.basename(src, ext).replace(/[^\w.-]+/g, "-");
		const isRaster = [".png", ".jpg", ".jpeg", ".webp", ".gif", ".bmp", ".tif", ".tiff"].includes(ext);

		if (sharp && isRaster && ext !== ".gif") {
			const outName = `${base}.webp`;
			await sharp(src)
				.rotate()
				.resize({ width: 1600, withoutEnlargement: true })
				.webp({ quality: 82 })
				.toFile(path.join(destDir, outName));
			const before = (fs.statSync(src).size / 1024).toFixed(0);
			const after = (fs.statSync(path.join(destDir, outName)).size / 1024).toFixed(0);
			ok(`${path.basename(src)} → ${outName}  ${C.dim}(${before}KB → ${after}KB)${C.reset}`);
			snippets.push(`![](/images/${slug}/${outName})`);
		} else {
			const outName = `${base}${ext}`;
			fs.copyFileSync(src, path.join(destDir, outName));
			ok(`${path.basename(src)} → ${outName}`);
			snippets.push(`![](/images/${slug}/${outName})`);
		}
	}

	say(`\n${C.bold}已放入 public/images/${slug}/${C.reset}`);
	say(`${C.dim}把这行粘到文章里：${C.reset}`);
	say(C.cyan + snippets.join("\n") + C.reset);
}

/* ---------------- publish ---------------- */

function cmdPublish(argv) {
	const flags = parseArgs(argv);
	const message =
		(flags.m && String(flags.m)) ||
		(flags.message && String(flags.message)) ||
		`post: 更新内容 ${nowStamp()}`;

	try {
		git(["add", "-A", "src/content/posts", "src/content/spec", "src/data", "public/images"]);
	} catch (e) {
		bad(`git add 失败：${e.message}`);
	}

	const staged = git(["diff", "--cached", "--name-only"]).trim();
	if (!staged) {
		warn("没有需要提交的内容改动。");
		return;
	}

	say(`${C.bold}即将提交这些文件：${C.reset}`);
	for (const f of staged.split("\n")) say(`  ${C.dim}+ ${f}${C.reset}`);

	try {
		git(["commit", "-m", message], { inherit: true });
	} catch {
		bad("git commit 失败（检查 git user.name / user.email 是否配置）。");
	}

	try {
		git(["push", "origin", "HEAD"], { inherit: true });
	} catch {
		bad("git push 失败：检查网络和 GitHub 凭据（gh auth login 或 SSH key）。");
	}

	ok("已推送，GitHub Actions 正在构建，1~3 分钟后线上生效。");
	say(`${C.dim}构建进度：https://github.com/ryan650-chan/mizuki-blog/actions${C.reset}`);
	say(`${C.dim}站点地址：https://blog.ryan650.cn${C.reset}`);
}

/* ---------------- main ---------------- */

const [cmd, ...rest] = process.argv.slice(2);

const help = () => {
	say(`${C.bold}Mizuki 写作助手${C.reset}

  ${C.cyan}pnpm post new "标题"${C.reset} [--slug 英文名] [--tags a,b] [--category 杂谈] [--draft]
      新建一篇文章，自动生成 frontmatter

  ${C.cyan}pnpm post list${C.reset}
      列出所有文章（含草稿标记、文件名）

  ${C.cyan}pnpm post img ./图1.png ./图2.jpg --slug 文章名${C.reset}
      压缩图片为 webp 放进 public/images/<文章名>/，并打印可粘贴的 Markdown

  ${C.cyan}pnpm post publish${C.reset} [-m "提交说明"]
      git add + commit + push，触发 GitHub Actions 自动部署
`);
};

switch (cmd) {
	case "new":
		cmdNew(rest);
		break;
	case "list":
	case "ls":
		cmdList();
		break;
	case "img":
	case "image":
		await cmdImg(rest);
		break;
	case "publish":
	case "push":
		cmdPublish(rest);
		break;
	default:
		help();
		if (cmd && cmd !== "help") process.exitCode = 1;
}
