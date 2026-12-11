# 国内部署指南（腾讯云 COS）

目标：让站点在国内网络下可以直接打开，不依赖 GitHub Pages，也不依赖被拦截的 `atsu.localhost.cc`。

两条路：

| 方案 | 上线时间 | 备案 | 访问地址 | 适合 |
| --- | --- | --- | --- | --- |
| A. COS 大陆存储桶 + 默认域名 | 约 10 分钟 | 不需要 | `https://<桶名>.cos.ap-shanghai.myqcloud.com` | 先让国内能打开、内部演示、临时对外 |
| B. 自有域名 + ICP 备案 + 自定义域名 | 1–3 周 | 需要 | `https://www.你的域名.com` | 正式对外、品牌与 SEO |

> COS 的默认域名属于腾讯云，国内可直接访问，不需要备案；只有绑定**自定义域名**到大陆存储桶时才要求备案。

---

## 方案 A：COS 大陆桶（免备案，最快）

### 1. 创建存储桶

登录 [对象存储 COS 控制台](https://console.cloud.tencent.com/cos) → 存储桶列表 → 创建存储桶：

- 名称：`atsu-web-<任意数字>`（全局唯一，记下来）
- 地域：**上海**（或广州、北京，离用户近即可）
- 访问权限：**公有读私有写**
- 其余默认

### 2. 开启静态网站

进入桶 → 基础配置 → 静态网站 → 开启：

- 索引文档：`index.html`
- 错误文档：`404.html`
- 强制 HTTPS：开启

### 3. 上传站点

桶 → 文件列表 → 上传文件 / 上传文件夹，把 `yuantu-web` 里的内容传到**桶根目录**：

```
index.html
products.html
product.html
about.html
solutions.html
cases.html
news.html
contact.html
404.html
assets/...
```

也可以解压 `yuantu-web-upload.zip` 后用 [COSBrowser](https://cloud.tencent.com/document/product/436/11366) 直接拖拽。

### 4. 访问与自测

```
https://<桶名>.cos.ap-shanghai.myqcloud.com/
https://<桶名>.cos.ap-shanghai.myqcloud.com/products.html
https://<桶名>.cos.ap-shanghai.myqcloud.com/assets/download/yuantu-selection-2026.pdf
```

### 5. 后续更新

控制台重新上传覆盖即可；或用 `coscmd` 同步：

```bash
pip install coscmd
coscmd config -a <SecretId> -s <SecretKey> -b <桶名> -r ap-shanghai
cd yuantu-web
coscmd upload -r ./ / --ignore "*.git*"
```

> SecretId/SecretKey 建议用子账号，只授予该桶的 COS 读写权限，用完可删除。

### 6. 建议同步修改的站点配置

部署到 COS 后，把 `sitemap.xml`、`robots.txt`、各页面的 `canonical` / `og:url` 从 `https://atsu.localhost.cc` 改成新的访问地址；如果暂时只是演示，可以先不改。

---

## 方案 B：自有域名 + 备案（正式站）

1. **买域名**：腾讯云 → 域名注册（`.com` 约 ¥60/年，`.cn` 约 ¥30/年）。
2. **实名认证**：域名注册后完成实名，通常 1 个工作日。
3. **ICP 备案**：腾讯云 → 备案 → 新增网站：
   - 主体证件、负责人证件、幕布照/视频核验
   - 网站名称、服务内容、域名
   - 周期一般 7–20 个工作日
4. **绑定域名**：备案通过后，COS → 域名与传输管理 → 自定义源站域名 → 添加 `www.你的域名.com`，绑定 SSL 证书（腾讯云免费 DV）。
5. **DNS**：DNSPod 添加 CNAME 指向 COS 提供的地址。
6. **可选 CDN**：加速域名选中国大陆，需已备案。

---

## 常见问题

**Q：COS 默认域名能长期用吗？**
能访问、能收录，但 URL 长、不利品牌。正式对外建议尽快换自有域名。

**Q：为什么 GitHub Pages / atsu.localhost.cc 国内打不开？**
`localhost.cc` 整个域名段被运营商/反诈拦截（HTTP 会被 302 到 js96110），与站点本身无关。换主机也无效，只能换域名。

**Q：更新站点会中断吗？**
静态站点覆盖上传不会中断，CDN 缓存可手动刷新。

**Q：费用？**
存储按量（几 GB 每月几毛钱），流量约 ¥0.5/GB；小站一个月通常几元以内。
