# README

在同一域名下，分别部署到3个数据中心，如：

```mermaid
flowchart TD

User[Global User]

CDN[Alibaba Cloud CDN / TLS + Cache + Path Routing]

USLB[US ALB]
EULB[EU ALB]
SGLB[SG ALB]

User --> CDN

CDN -->|/us-en/*| USLB
CDN -->|/eu-en/*| EULB
CDN -->|/amea-en/* or /| SGLB
```

在本地开发使用的是docker compose，帮我修改配置，用 Nginx 模拟 CDN 的 Path routing + 回源行为。
本地模拟：
```
Browser
   ↓
nginx (模拟 CDN)
   ↓
/        → nextjs_main
/us-en   → nextjs_us
/eu-en   → nextjs_eu
/amea-en → nextjs_amea
```


## 本地模拟

```
Browser
   ↓
 nginx (模拟 CDN)
   ↓
/        → nextjs_main
/us-en/  → nextjs_us
/eu-en/  → nextjs_eu
/amea-en/ → nextjs_amea
```

### 运行方式

```bash
docker compose up --build
```

浏览器访问：

- http://localhost:3000/ → Main
- http://localhost:3000/us-en/ → US
- http://localhost:3000/eu-en/ → EU
- http://localhost:3000/amea-en/ → AMEA

### 同区域回源（避免跨区访问）

生产上 nextjs_us / nextjs_eu / nextjs_amea 分别部署在美国、德国、新加坡。若 JS/图片统一回源到某一区域，其他区域用户会跨区拉取，延迟大。因此：

- **构建时**：各区域使用不同 `ASSET_PREFIX`（main 为空，us 为 `/us-en`，eu 为 `/eu-en`，amea 为 `/amea-en`），生成的 HTML 中资源地址带前缀，如 `/us-en/_next/static/...`。
- **Nginx**：`/us-en/_next/`、`/eu-en/_next/`、`/amea-en/_next/` 分别回源到对应区域，根路径 `/_next/` 回源到 main。这样每个区域的页面和静态资源都从同一区域拉取。

### 文件说明

- `docker-compose.yml`：定义 nginx + 4 个 Next.js 服务，各区域 build 时传入对应 `ASSET_PREFIX`
- `nginx/nginx.conf`：Path routing；`/区域/_next/` 回源到同区域，页面路径回源时去掉前缀
- `app/`：Next.js 应用，构建时 `ASSET_PREFIX`、运行时 `REGION` 区分区域