# twilighty · Dai Yihang 的个人博客

本地改版基于 [DYH0310/dyh0310.github.io](https://github.com/DYH0310/dyh0310.github.io) 的提交 `1ddc5962e060aa8bb9ee2d7eed259f441e30e55e`。新版在本地 `redesign/editorial` 分支开发，发布分支为 `main`。

## 本地运行

安装 [Hugo Extended 0.161.1](https://github.com/gohugoio/hugo/releases/tag/v0.161.1)，将 hugo 加入 PATH。预览打包与检查脚本使用 Python 3.9 及以上版本的标准库。在仓库根目录打开 PowerShell。

```powershell
hugo version
hugo server --bind 127.0.0.1 --port 1313 --cacheDir "$PWD/.cache"
```

浏览器访问 [本地预览](http://127.0.0.1:1313/)，按 Ctrl+C 停止。模板、样式、插画都随仓库提供，字体使用系统宋体和黑体。不同系统的字体与换行会略有差异。

## 生成与检查

```powershell
hugo --minify --panicOnWarning --cleanDestinationDir --cacheDir "$PWD/.cache"
python tools/check.py
python tools/preview.py
```

- `public/` 用于 HTTP 托管。检查脚本验证站内链接、资源、RSS 和站点地图。
- `preview/` 是可离线打开的副本。双击 `preview/index.html`，或将整个目录压缩后发送，解压后打开。未下载的微信配图和 GitHub 联系链接需要网络。
- 两个目录专用于构建输出，重新构建时会清理旧产物。各自的源文件保存在下表所列位置。

## 内容与版式

| 位置 | 用途 |
| --- | --- |
| `hugo.toml` | 站名、作者名与 GitHub 地址 |
| `content/_index.md`、`content/about.md` | 首页简介与关于我 |
| `data/cv.yaml` | 实习、研究、论文状态和部分奖项，按工作区中文简历整理 |
| `content/posts/` | 公开文章，正文使用 Markdown |
| `archive/` | 旧站 16 份原稿，未加入公开构建 |
| `layouts/`、`assets/style.css` | 页面模板、排版、窄屏适配与夜间模式 |
| `assets/images/`、`static/mark.svg` | 三幅生成插画原图与站标，构建时由 Hugo 输出 WebP 图片 |

增加文章时，在 `content/posts/` 下复制一篇并修改文件名、标题、日期、分类（`topic`）、摘要（`description`）与正文。`cover` 对应 `assets/images/` 下 PNG 文件的文件名，不含扩展名。删除该字段可使用纯文字版。首页依日期倒序展示最近三篇，目录按年份归档。简历原件、学校邮箱与手机号未加入站点。

## 公众号文章与图解

批量导入可使用 Python 3.9+ 和 Beautiful Soup（`python -m pip install beautifulsoup4`）。运行 `python tools/import_wechat.py 文章目录` 读取浏览器保存的 HTML，也可以把目录替换为多个用空格分开的公开文章链接。导入器只收录带有本公众号名称、原文链接和发布日期的页面，自动跳过重复链接。新稿带有 `draft: true`，可用 `hugo server -D` 预览，确认后删除草稿字段。

公众号文章的 `source` 指向首发链接，`byline` 保留该期署名。原图用 `{{< wx-image "图片网址" "1" >}}` 标记，在项目根目录运行 `python tools/wechat_images.py` 可将缺少的配图下载到 `static/wechat/文章文件名/`。重新构建时优先使用本地图片。打开文章时，浏览器自动从微信加载尚未下载的配图，加载失败时显示原图链接。

行内公式使用 `$...$`，独立公式用单独成行的 `$$` 包围。Hugo 在构建时生成 MathML。公式转换失败时保留 TeX 源码。

在文章头部设置 `diagrams: true`，在正文独立一行插入 `{{< diagram "coin" >}}`。可选图解有 `coin`（硬币状态）、`vc`（区间分类）、`pac`（圆环采样）和 `shapley`（边际贡献）。图形在 `layouts/_partials/figures/`，交互逻辑在 `assets/diagrams.js`，每种图解在同一篇文章内使用一次。另有 convex（凸集）、xor（异或网络）、projection（主成分投影）、clusters（K-means）、inverse（伪逆与岭回归）。机器学习系列导航按 mlPart 排序，mlTopic 为各篇导航标题。

## 设计参考与发布

比较了 [Eleventy Base Blog](https://github.com/11ty/eleventy-base-blog)、[Hugo XMin](https://github.com/yihui/hugo-xmin) 和 [Hugo Prose](https://prose.yihui.org/about/)。选用 [Hugo](https://github.com/gohugoio/hugo)，参考 XMin 的轻量结构和 Prose 的阅读版心，自行编写模板与样式。首页采用暖白纸色、朱红站标、宋体标题和水墨横幅，文章正文限宽 704px。

[GitHub Pages 工作流](.github/workflows/hugo.yml) 在推送至 main 或手动触发时运行，固定 Hugo 版本并校验安装包。GitHub Pages 的构建来源需设为 GitHub Actions。工作流只上传 public 目录。部署步骤参见 [Hugo 官方指南](https://gohugo.io/host-and-deploy/deploy-to-github-pages/)。
