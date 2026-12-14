# 部署与运维（atsu.cc）

当前线上：**https://atsu.cc**（腾讯云 COS 香港 + 自定义域名 + 静态网站源站）。

## 架构

| 项 | 值 |
| --- | --- |
| 域名 | `atsu.cc`、`www.atsu.cc`（DNSPod 解析） |
| CNAME | `atsu-web-1540916600.cos-website.ap-hongkong.myqcloud.com` |
| 存储桶 | `atsu-web-1540916600`，地域 `ap-hongkong`，公有读私有写 |
| 源站类型 | **静态网站源站（WEBSITE）**，不是默认源站 |
| 静态网站 | 索引 `index.html`，错误 `404.html`，强制 HTTPS |
| 证书 | `d3YwWqZf`（含 `atsu.cc` / `www.atsu.cc`，到期 2027-03-11） |
| 代码仓库 | `github.com/Bing44011/atsu`（`main`） |

> 关键点：自定义域名的源站类型必须是 **静态网站源站**，CNAME 必须指向 `cos-website` 域名，否则根路径 `/` 会 403。

## 日常发布

### 方式 A：GitHub Actions（推荐）

1. 仓库 Settings → Secrets and variables → Actions，添加 `COS_SECRET_ID`、`COS_SECRET_KEY`
2. push 到 `main` 自动部署；也可以 Actions → **Deploy to Tencent COS** → Run workflow 手动触发
3. 工作流：`.github/workflows/deploy-cos.yml`，脚本：`scripts/deploy_cos.py`

脚本会按正确路径上传全部文件、设置 `public-read`，并删除远端已不存在的旧文件。

### 方式 B：本地一键部署

在仓库上一级目录放 `.cos.env`（**不要提交**）：

```
COS_SECRET_ID=...
COS_SECRET_KEY=...
COS_BUCKET=atsu-web-1540916600
COS_REGION=ap-hongkong
```

然后：

```powershell
python run_deploy.py
```

### 方式 C：控制台手动上传

根目录 HTML 直接传到桶根；`assets/` 下的文件必须保持 `assets/css/...`、`assets/img/...` 的目录结构。上传后删除不再引用的旧图，避免残留。

## 首次配置清单

1. 创建香港桶，权限“公有读私有写”
2. 基础配置 → 静态网站：索引 `index.html`、错误 `404.html`、强制 HTTPS
3. 域名与传输管理 → 自定义源站域名 → 添加 `atsu.cc`，源站类型选 **静态网站源站**，绑定证书
4. DNSPod 添加 CNAME：`@` 和 `www` → `atsu-web-1540916600.cos-website.ap-hongkong.myqcloud.com`
5. 等域名状态变为“上线”，访问 `https://atsu.cc/`

## 部署后检查

```powershell
curl.exe -s -o NUL -w "%{http_code}`n" https://atsu.cc/
curl.exe -s -o NUL -w "%{http_code}`n" https://atsu.cc/products.html
curl.exe -s -o NUL -w "%{http_code}`n" https://atsu.cc/product.html?id=s301
curl.exe -s -o NUL -w "%{http_code}`n" https://atsu.cc/assets/download/ATSU-S301-datasheet.pdf
curl.exe -s -o NUL -w "%{http_code}`n" https://atsu.cc/assets/css/style.css
```

- [ ] 首页、产品、详情、关于、方案、案例、新闻、联系均 200
- [ ] `assets/` 下 CSS / JS / 图片 / PDF 均 200
- [ ] 404 返回自定义 `404.html`
- [ ] `https://www.atsu.cc` 证书正常
- [ ] 手机端导航、筛选、FAQ、表单可用

## 故障排查

**根路径 `/` 403，其他页面正常**
检查自定义域名源站类型是否为“静态网站源站”，CNAME 是否指向 `cos-website` 域名。改完等 5–30 分钟生效。

**`www` 打开提示不安全**
给 `www.atsu.cc` 单独绑定证书（证书 SAN 已含 www），并开启强制 HTTPS。绑定后清缓存或用无痕窗口。

**改了文件线上没变**
浏览器缓存：Ctrl+F5；CDN/边缘缓存：等几分钟；确认部署日志里文件已上传（对比文件大小或 ETag）。

**API 返回 403**
密钥被删除或权限不足。新建 COS 子账号密钥，只授予该桶读写权限，更新 `.cos.env` 或 GitHub Secrets。

## 安全

- `.cos.env`、密钥、`run_deploy.py` 的凭据不要提交到仓库，不要发到公开渠道。
- 子账号只给 `QcloudCOSFullAccess` 或该桶的最小权限；任务结束可删除子账号。
- 仓库是公开的，`DEPLOY.md` 等文档只写桶名/域名，不写密钥。

## 历史方案

- GitHub Pages + `atsu.localhost.cc`：`localhost.cc` 域名段在国内被拦截，已放弃。
- 大陆 COS：绑定自定义域名需要 ICP 备案，见 [DOMESTIC-DEPLOY.md](DOMESTIC-DEPLOY.md)。
