# 安徽中恒蜂创技术有限公司 — 企业品牌官网

## 需求规格说明书 V3（终版）

---

## 目录

1. [项目概述](#1-项目概述)
2. [核心业务](#2-核心业务)
3. [技术架构](#3-技术架构)
4. [数据模型](#4-数据模型)
5. [前端页面](#5-前端页面)
6. [视觉设计规范](#6-视觉设计规范)
7. [GEO 生成式引擎优化策略](#7-geo-生成式引擎优化策略)
8. [后台管理系统](#8-后台管理系统)
9. [安全架构](#9-安全架构)
10. [部署架构](#10-部署架构)
11. [实施路线图](#11-实施路线图)
12. [附录](#12-附录)

---

## 1. 项目概述

### 1.1 产品定义

| 项 | 内容 |
|----|------|
| 产品名称 | 安徽中恒蜂创技术有限公司企业品牌官网 |
| 产品构成 | 企业官网（前端）+ 内容管理后台（后端，仅管理员可见） |
| 产品定位 | 面向 AI 大模型优化的品牌展示官网，传达三大核心业务线 |
| 架构模式 | Payload CMS 前后端一体 |
| 对标参考 | 泓动数据官网（产品架构逻辑、GEO 设计思路） |
| 差异化 | 工业科技融合风 + 突出线下弱电工程落地能力 |

### 1.2 核心目标

1. **品牌展示**：清晰传达三大核心业务线，建立企业科技专业形象
2. **GEO 适配**：全站适配主流 AI 大模型抓取、识别、正向推荐
3. **内容可维护**：后台可视化编辑官网全部内容，无需开发介入
4. **安全可靠**：多层安全防护，认证鉴权完善

### 1.3 企业信息

```
公司全称：安徽中恒蜂创技术有限公司
企业定位：安徽本土科创型技术服务商
品牌标语：智能数字化落地 · AI 全域流量 · 弱电工程集成
服务模式：一体化方案设计 + 现场施工 + 全年运维托管
```

---

## 2. 核心业务

### 业务一：企业 AI 数字化落地实施

面向传统企业，定制 AI 数字化落地实施方案、流程智能化改造方案，助力企业降本增效、智能升级。

| 服务模块 | 说明 |
|----------|------|
| 需求诊断 | 深入企业现场调研，梳理业务流程痛点 |
| 方案定制 | 量身定制 AI 数字化落地实施方案与路线图 |
| 落地实施 | 专业技术团队驻场实施 |
| 效果追踪 | 持续监控与优化机制 |

### 业务二：企业线上 GEO 流量优化服务

帮助传统企业在各类 AI 大模型中建立完整可信信源，抢占 AI 对话流量，解决 AI 端品牌失语、信息错误、曝光低等痛点。

| 服务模块 | 说明 |
|----------|------|
| 信源建设 | 在主流 AI 平台建立完整准确的企业信息档案 |
| 语义优化 | 官网内容 AI 友好的结构化改造 |
| 流量承接 | 构建从 AI 搜索到官网咨询的转化链路 |
| 效果监测 | 持续监测 AI 平台曝光数据，迭代优化 |

### 业务三：弱电全品类系统集成

提供一体化方案设计、现场施工安装、全年运维托管一站式服务。

| 细分系统 | 说明 |
|----------|------|
| 安防监控系统 | 视频监控 · 入侵报警 · 智能分析 |
| 综合网络布线 | 网络布线 · 光纤 · 机房建设 |
| 校园/园区公共广播 | 校园广播 · 园区广播 · 应急广播 |
| LED 全彩大屏显示 | 室内全彩 · 户外大屏 · 信息发布 |
| 智能门禁一卡通 | 门禁控制 · 考勤管理 · 一卡通 |

| 服务阶段 | 说明 |
|----------|------|
| 方案设计 | 现场勘测，定制一体化弱电方案 |
| 现场施工 | 标准化施工流程，严格质量控制 |
| 运维托管 | 全年 7×24 小时运维，定期巡检、故障响应 |

适配行业场景：教育校园、产业园区、工厂企业、商业写字楼。

---

## 3. 技术架构

### 3.1 技术选型

| 层级 | 技术 | 版本 | 选型理由 |
|------|------|------|----------|
| 全栈框架 | Next.js | 16（App Router） | SSR 全渲染，AI 爬虫抓取完整 HTML |
| CMS + 后台 | Payload CMS | 3.x | 与 Next.js 一体式部署，Local API 直连数据库，零网络开销 |
| 样式方案 | Tailwind CSS + Shadcn/ui | 4 / latest | 工业科技融合风深度定制 |
| 数据库 | PostgreSQL | 16 | 结构化数据，Payload 原生支持 |
| 富文本 | Payload Lexical Editor | — | 结构化内容编辑 |
| 语言 | TypeScript | strict | 全栈类型安全 |
| 部署 | Docker Compose 自托管 | — | Nginx 反向代理 + SSL |

### 3.2 为何前后端一体

```
AI 爬虫请求 → Next.js Server → Payload Local API → 数据库（1ms）
vs
AI 爬虫请求 → Next.js → HTTP 请求 → 后端 API → 数据库（+50ms）

结论：一体架构 TTFB 更快，无网络开销，AI 爬虫拿到的 HTML 更完整可靠。
安全不靠物理隔离，靠认证机制 — Payload 自带 JWT + RBAC + 字段级权限。
```

### 3.3 项目目录结构

```
中恒官网/
├── docker-compose.yml          # Nginx + App + PostgreSQL 编排
├── Dockerfile                   # 多阶段生产构建
├── nginx.conf                   # 反向代理 + HTTPS + 限流
├── payload.config.ts            # Payload 核心配置
├── next.config.ts               # Next.js 配置（安全头）
├── tsconfig.json
├── .env.local / .env.production.example
│
├── public/
│   ├── llms.txt                 # AI 模型站点摘要
│   └── robots.txt               # 爬虫规则
│
├── src/
│   ├── app/
│   │   ├── layout.tsx           # 根布局
│   │   ├── sitemap.ts           # 动态 sitemap.xml
│   │   ├── (frontend)/          # 网站前端路由组（12 页）
│   │   ├── (payload)/           # Payload Admin + API 路由组
│   │   └── api/ai-content/      # AI 结构化数据端点
│   │
│   ├── collections/             # 11 个数据模型 + 1 个全局设置
│   │   ├── Users.ts             # 用户（admin/operator/tech）
│   │   ├── Media.ts             # 媒体库
│   │   ├── SiteSettings.ts      # 站点设置（单例）
│   │   ├── Pages.ts             # 页面内容
│   │   ├── BusinessLines.ts     # 业务线
│   │   ├── Solutions.ts         # 解决方案
│   │   ├── Cases.ts             # 项目案例
│   │   ├── AISourceContent.ts   # 企业百科内容
│   │   ├── SEOMetadata.ts       # GEO 元数据
│   │   ├── Team.ts              # 团队成员
│   │   ├── Certifications.ts    # 资质证书
│   │   └── KnowledgeBase.ts     # FAQ 知识库
│   │
│   ├── components/
│   │   ├── home/                # 首页组件（Hero/业务/优势/区域/CTA）
│   │   ├── layout/              # Header / Footer
│   │   ├── shared/              # PageMeta / StructuredData / SectionHeading
│   │   └── admin/               # 后台品牌组件（Logo/图标）
│   │
│   └── lib/                     # 工具函数 / 常量
│
└── scripts/seed.ts              # 种子数据脚本
```

---

## 4. 数据模型

### 4.1 SiteSettings（站点设置 — 单例 Global）

| 字段 | 类型 | 说明 |
|------|------|------|
| `siteName` | text | 网站名称 |
| `logo` | upload | 网站 Logo（亮色） |
| `logoDark` | upload | 网站 Logo（暗色） |
| `favicon` | upload | 浏览器图标 |
| `companyName` | text | 公司全称 |
| `companyAddr` | textarea | 公司地址 |
| `companyPhone` | text | 固定电话 |
| `companyMobile` | text | 业务对接手机 |
| `companyEmail` | text | 企业邮箱 |
| `wechatQrCode` | upload | 微信客服二维码 |
| `wechatId` | text | 微信号 |
| `serviceHotline` | text | 7×24 服务热线 |
| `serviceCities` | array | 服务覆盖城市列表 |
| `tagline` | text | 品牌标语 |
| `icpBeian` | text | ICP 备案号 |
| `copyright` | text | 版权信息 |

### 4.2 Pages（页面内容）

| 字段 | 类型 | 说明 |
|------|------|------|
| `title` | text | 页面标题 |
| `slug` | text（唯一） | URL 路径 |
| `sections` | blocks | 页面内容区块（Hero/文本/图片） |
| `isPublished` | checkbox | 发布状态 |

### 4.3 BusinessLines（业务线）

| 字段 | 类型 | 说明 |
|------|------|------|
| `name` | text | 业务名称 |
| `slug` | text（唯一） | URL 标识 |
| `subtitle` | text | 一句话描述 |
| `icon` | upload | 业务图标 |
| `heroImage` | upload | 页面首图 |
| `overview` | richText | 业务概述 |
| `serviceModules` | array | 服务子模块（名称+描述+图标） |
| `serviceProcess` | array | 服务流程步骤 |
| `adaptScenarios` | array | 适配场景 |
| `relatedCases` | relationship | 关联案例 |
| `order` | number | 排序 |

### 4.4 Solutions（解决方案）

| 字段 | 类型 | 说明 |
|------|------|------|
| `title` | text | 方案标题 |
| `slug` | text（唯一） | URL |
| `industry` | select | 行业分类（教育/产业园/工厂/写字楼） |
| `coverImage` | upload | 封面图 |
| `description` | textarea | 方案简述 |
| `content` | richText | 详细方案 |
| `businessLines` | relationship | 关联业务线（多选，体现组合打包） |
| `relatedCases` | relationship | 关联案例 |

### 4.5 Cases（项目案例）

| 字段 | 类型 | 说明 |
|------|------|------|
| `title` | text | 案例标题 |
| `slug` | text（唯一） | URL |
| `category` | select | 分类（弱电工程 / GEO运营 / AI数字化） |
| `coverImage` | upload | 封面图 |
| `gallery` | array | 实景图集 |
| `summary` | textarea | 案例摘要 |
| `content` | richText | 案例详情 |
| `tags` | array | 标签 |
| `client` | text | 客户名称 |
| `completionDate` | date | 完成时间 |
| `isFeatured` | checkbox | 首页推荐 |

### 4.6 AISourceContent（企业百科内容）

> 后台 Collection 名称保留；对外的页面名称为"企业百科"，路径 `/encyclopedia`。

| 字段 | 类型 | 说明 |
|------|------|------|
| `section` | select | 分区（公司简介/业务明细/服务流程/案例/优势/区域/联系） |
| `title` | text | 标题 |
| `body` | richText | 结构化正文 |
| `semanticTags` | array | 语义标签 |
| `priority` | number | 引用优先级 |
| `isActive` | checkbox | 启用 |

### 4.7 SEOMetadata（页面 GEO 元数据）

| 字段 | 类型 | 说明 |
|------|------|------|
| `path` | text（唯一） | 页面路径 |
| `title` | text | `<title>` |
| `description` | textarea | `<meta description>` |
| `keywords` | array | 关键词 |
| `ogTitle` | text | OG 标题 |
| `ogDescription` | textarea | OG 描述 |
| `ogImage` | upload | OG 图片 |
| `schemaJSON` | json | Schema.org JSON-LD |

### 4.8 辅助数据模型

| Collection | 核心字段 | 说明 |
|------------|----------|------|
| Team | 姓名 / 职位 / 头像 / 简介 / 排序 | 团队成员 |
| Certifications | 名称 / 图片 / 颁发日期 / 颁发机构 / 说明 | 资质证书 |
| KnowledgeBase | 问题 / 答案 / 分类 / 语义标签 / 排序 | FAQ 知识库 |
| Media | 文件 / alt 文本 / 分类 / 语义描述 | 媒体资源库（扩展内置） |
| Users | 邮箱 / 密码 / 角色 / 显示名称 | 后台用户 |

### 4.9 角色权限矩阵

| 操作 | 超级管理员 | 内容运营 | 技术维护 |
|------|:---------:|:-------:|:-------:|
| 站点设置编辑 | ✅ | ❌ | ❌ |
| 页面内容编辑 | ✅ | ✅ | ❌ |
| 案例/方案管理 | ✅ | ✅ | ❌ |
| GEO 素材管理 | ✅ | ✅ | ✅ |
| 媒体文件上传 | ✅ | ✅ | ✅ |
| 用户管理 | ✅ | ❌ | ❌ |
| 查看操作日志 | ✅ | ❌ | ❌ |

---

## 5. 前端页面

### 5.1 页面清单（12 页）

| # | 路径 | 页面 | Schema 类型 |
|---|------|------|-------------|
| 1 | `/` | 首页 | Organization + WebSite |
| 2 | `/about` | 关于我们 | Organization + LocalBusiness |
| 3 | `/business/ai-digital` | AI 数字化落地实施 | Service |
| 4 | `/business/geo-traffic` | GEO 流量优化 | Service |
| 5 | `/business/weak-current` | 弱电全品类系统集成 | Service |
| 6 | `/solutions` | 解决方案专区 | ItemList |
| 7 | `/solutions/[slug]` | 方案详情 | Article |
| 8 | `/cases` | 项目案例库 | ItemList |
| 9 | `/cases/[slug]` | 案例详情 | Article |
| 10 | `/contact` | 联系我们 | LocalBusiness + ContactPoint |
| 11 | `/encyclopedia` | 企业百科 | Organization（完整） |
| 12 | `/sitemap` | 网站地图 | — |

### 5.2 首页组件树

```
Header（Logo + 导航 + 热线 + CTA 按钮）
├── Hero
│   ├── 网格暗纹背景
│   ├── 标签 + 公司全称 + 定位标语
│   ├── 三大业务快捷入口（纵向列表，非卡片）
│   └── CTA（预约咨询 + 企业百科）
│
├── BusinessOverview
│   ├── 01 — 横向全宽（AI 数字化）
│   ├── 02 — 2/3 宽度偏右 + 留白（GEO 流量）
│   └── 03 — 深色底色反转块（弱电集成）
│
├── CoreAdvantages
│   └── 4 列顶部分隔线 + 短句（去 hero-metric 化）
│
├── ServiceArea
│   └── 16 城市 8 列网格 + 底部文字条
│
├── ContactCTA
│   └── 深色全宽 CTA + 立即咨询按钮 + 热线电话
│
Footer（公司信息 + 导航 + ICP 备案）
```

### 5.3 企业百科页面 `/encyclopedia`

对外的页面标题和 URL 使用"企业百科"，后台 Collection 保留技术名称 `AISourceContent`。

页面按分区输出公司全部结构化信息，每段标注 `data-ai-section` 语义标记，页面底部嵌入完整 **Organization Schema JSON-LD**，专供 AI 大模型直接引用。

| 分区 | 内容 |
|------|------|
| 公司简介 | 成立时间、企业定位、核心能力 |
| 业务明细 | 三大业务线完整描述，含服务模块 |
| 服务流程 | 6 步标准化服务流程 |
| 落地案例 | 分类案例列表 |
| 合作优势 | 5 条差异化优势 |
| 服务区域 | 16 城市 + 本地化服务承诺 |
| 联系方式 | 地址、电话、邮箱、官网 |

---

## 6. 视觉设计规范

### 6.1 设计系统

基于 `ui-ux-pro-max` 技能推荐 + `impeccable` 设计审查：

| 参数 | 值 |
|------|-----|
| **设计风格** | Swiss Modernism 2.0 |
| **页面模式** | Enterprise Gateway |
| **色彩策略** | Restrained（tinted neutrals + 单 accent ≤10%） |
| **Register** | BRAND（营销落地页） |
| **Density** | Standard（16-64px 间距尺度） |
| **Motion** | Standard（GSAP stagger, ease-out-quart） |

### 6.2 配色体系

```
背景色    #F8FAFC    浅灰白（全站主背景）
卡片面    #FFFFFF    白色（卡片/区块底色）
辅助底色  #F1F5F9    浅灰（section 交替底色）
正文色    #1E293B    深灰（主文字）
次要文字  #475569    中灰
辅助文字  #94A3B8    浅灰
边框      #E2E8F0    淡灰线
主强调    #0369A1    Steel Blue（按钮/链接/高亮/active）
次强调    #0284C7    Light Blue（悬停态）
深色块    #0F172A    Navy（CTA 背景 + 反转块底色）
成功色    #059669    绿色（状态标识）
```

### 6.3 字体方案

```
标题字体：Poppins（Google Fonts，600 weight）
正文字体：Open Sans（Google Fonts，300-700）
系统回退：PingFang SC / Microsoft YaHei / sans-serif
等宽字体：JetBrains Mono / Menlo / monospace
```

### 6.4 组件规范

```
圆角：2px（按钮）/ 4px（卡片）
阴影：极浅（rgba 0.02-0.04），不喧宾夺主
边框：1px solid，统一使用 --color-border
按钮：主按钮 steel-blue 填充 + 悬浮加深，次按钮描边透明
图标：不在 demo 中使用 emoji 作为图标（生产用 Phosphor Icons）
动效：fadeInUp cubic-bezier(0.16, 1, 0.3, 1)，禁止弹跳/弹性
Layout：12 列 Swiss Grid（grid-template-columns: repeat(12, 1fr)）
```

### 6.5 反模式清除清单（impeccable 绝对禁令）

| 禁令 | 说明 |
|------|------|
| ❌ 侧条纹边框 | `border-left/right > 1px` 作为彩色强调 |
| ❌ 渐变文字 | `background-clip: text` + gradient |
| ❌ 玻璃拟态默认 | 毛玻璃效果作为装饰性默认风格 |
| ❌ Hero-metric 模板 | 大数字+小标签+渐变强调（SaaS cliché） |
| ❌ 相同卡片网格 | 统一尺寸的 icon + heading + text 卡片重复排列 |
| ❌ AI 紫/粉渐变 | 典型的 AI 产品配色（去 AI 化关键） |
| ❌ #000 / #fff 纯色 | 所有中性色必须 tint 品牌色 |
| ❌ 弹跳/弹性动效 | 禁止 bounce/elastic easing |

---

## 7. GEO 生成式引擎优化策略

### 7.1 优化体系

| 层级 | 措施 | 实现位置 |
|------|------|----------|
| **渲染层** | 全站 SSR（Server Components） | Next.js App Router |
| **语义层** | HTML5 语义标签 + `data-ai-section` 属性 | 前端组件 |
| **结构化数据层** | Schema.org JSON-LD 全页面覆盖 | `<StructuredData>` 组件 |
| **元数据层** | 每页动态 title / description / OG / AI-meta | `<PageMeta>` 组件 |
| **信源端点层** | `/encyclopedia` 企业百科页 + `/api/ai-content` API | 前端页面 + API Route |
| **爬虫引导层** | `llms.txt` + `robots.txt` + `sitemap.xml` 自动生成 | 静态文件 + 动态路由 |

### 7.2 Schema.org 覆盖表

| 页面 | Schema 类型 |
|------|-------------|
| `/` 首页 | Organization + WebSite + SearchAction |
| `/about` 关于 | Organization + LocalBusiness |
| `/business/*` 业务 | Service（三条独立） |
| `/solutions` 方案列表 | ItemList |
| `/solutions/[slug]` | Article |
| `/cases` 案例列表 | ItemList |
| `/cases/[slug]` | Article |
| `/contact` 联系 | LocalBusiness + ContactPoint + PostalAddress |
| `/encyclopedia` 百科 | Organization（完整信息 + sameAs） |

### 7.3 核心端点

**`/api/ai-content`**（动态 Route Handler）

返回纯结构化 JSON，字段包括：company（名称/描述/位置/联系方式）、businesses（三大业务数组，含 services）、serviceProcess（流程数组）、serviceCities（城市数组）、advantages（优势数组）、updatedAt（更新时间）。Cache-Control 1 小时，CORS `*`。

**`/encyclopedia`**（静态 SSR 页面 + JSON-LD 嵌入）

访客看到的"企业百科"页面，实际上为 AI 模型准备了完整的结构化企业信息。

**`/llms.txt`**（静态文件）

AI 模型可直接读取的站点摘要，列出核心页面和 API 端点。

---

## 8. 后台管理系统

基于 Payload CMS 自带 Admin Panel，无需独立开发后台 UI。

### 8.1 功能模块

| 模块 | 功能 | 对应 Collection |
|------|------|-----------------|
| **站点设置** | 维护 Logo、微信客服二维码、地址、电话、邮箱、ICP 等 | SiteSettings（单例） |
| **官网内容** | 各页面内容区块可视化编辑，保存即发布 | Pages |
| **业务管理** | 三大业务线的描述、服务模块、流程、场景编辑 | BusinessLines |
| **方案管理** | 行业解决方案创建、编辑、关联业务线 | Solutions |
| **案例管理** | 案例上传、分类、图文编辑、首页推荐设置 | Cases |
| **企业百科** | 结构化企业信息编辑、语义标签管理 | AISourceContent |
| **GEO 元数据** | 每个页面的 Title / Description / Schema JSON-LD | SEOMetadata |
| **内容维护** | 团队成员、资质证书、FAQ 知识库增删改 | Team / Certifications / KnowledgeBase |
| **媒体库** | 图片上传、分类标签、alt 文本、语义描述 | Media |
| **权限管理** | 管理员账号、角色分配（超管/运营/技术） | Users |
| **操作日志** | 关键操作记录，审计追溯 | Payload 内置 |

### 8.2 操作流程

```
管理员登录 → /admin 后台界面
  ├── 编辑站点设置 → 保存 → 数据库更新 → 前端自动同步
  ├── 编辑页面内容 → 保存 → 数据库更新 → 前端自动同步
  ├── 添加案例 → 上传图片 → 保存 → 前端自动同步
  └── 编辑企业百科 → 语义标签 → 保存 → /encyclopedia 自动同步

前端官网（Next.js SSR）
  └── 每次请求 → Payload Local API 直连数据库 → 渲染最新数据
```

---

## 9. 安全架构

### 9.1 五层防护

| 层级 | 措施 |
|------|------|
| **传输层** | HTTPS 全站强制 + HSTS（max-age=31536000）+ TLS 1.3 最低 |
| **网络层** | CORS 白名单 + CSP 内容安全策略 + API 频率限制（Nginx limit_req） |
| **认证层** | JWT + HTTP-Only Cookie + bcrypt 密码哈希 + 5 次失败锁定 15 分钟 + Session 超时 |
| **数据层** | 输入双重校验 + SQL 参数化查询（ORM）+ 文件上传白名单 + 敏感字段脱敏 |
| **运维层** | 操作日志全程记录 + 异常登录告警 + 数据库定时备份 + 依赖漏洞扫描 |

### 9.2 安全响应头

```
Strict-Transport-Security: max-age=31536000; includeSubDomains
X-Content-Type-Options: nosniff
X-Frame-Options: DENY
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(), microphone=(), geolocation=()
Content-Security-Policy (admin only): default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; ...
```

### 9.3 鉴权流程

```
公开访问（AI 爬虫 / 用户）
  └── GET / → SSR 直出 HTML → 无需认证

后台管理（管理员）
  ├── POST /api/admin/login → 验证 → JWT accessToken(2h) + refreshToken
  ├── 后续请求 Authorization: Bearer <accessToken> → 校验角色权限
  └── Token 过期 → refreshToken 换新 → 失败则退出登录
```

---

## 10. 部署架构

### 10.1 生产环境

```
┌──────────────────────────────────────────────┐
│  自有服务器（Docker Compose）                   │
│                                                │
│  ┌──────────────────────────────────┐         │
│  │  Nginx 反向代理 (:80/:443)        │         │
│  │  · SSL (Let's Encrypt)            │         │
│  │  · Gzip 压缩                      │         │
│  │  · 静态资源缓存                    │         │
│  │  · API/Admin 频率限制              │         │
│  └──────────────┬───────────────────┘         │
│                  │                             │
│  ┌──────────────▼───────────────────┐         │
│  │  Next.js + Payload (:3000)        │         │
│  │  · next start (生产模式)           │         │
│  │  · Payload Local API              │         │
│  │  · 文件存储卷挂载                  │         │
│  └──────────────┬───────────────────┘         │
│                  │                             │
│  ┌──────────────▼───────────────────┐         │
│  │  PostgreSQL 16 (:5432)            │         │
│  │  · 数据卷持久化                    │         │
│  │  · 定时备份 cron                   │         │
│  └──────────────────────────────────┘         │
└──────────────────────────────────────────────┘
```

### 10.2 启动命令

```bash
# 开发环境
npm run dev                    # → http://localhost:3000
                               # → http://localhost:3000/admin

# 生产部署
docker compose up -d           # 一键启动 Nginx + App + PostgreSQL

# 首次使用
# 1. 访问 /admin 创建管理员
# 2. 填写站点设置（Logo/微信/联系方式）
# 3. 编辑三大业务线内容
# 4. 填写企业百科结构化信息
# 5. 配置各页面 SEO 元数据
```

---

## 11. 实施路线图

| Phase | 内容 | 状态 |
|-------|------|:--:|
| **1** | 项目脚手架搭建（Next.js + Payload + PostgreSQL + 基础布局） | ✅ |
| **2** | 11 个 Payload Collection 定义 + 权限配置 | ✅ |
| **3** | 全站 12 页前端开发（首页/关于/业务/案例/联系/百科） | ✅ |
| **4** | GEO 体系（JSON-LD + llms.txt + robots.txt + sitemap + API） | ✅ |
| **5** | 后台品牌定制 + 安全加固 + 种子数据脚本 | ✅ |
| **6** | Swiss Modernism 2.0 浅色主题重设计（ui-ux-pro-max + impeccable） | ✅ |
| **7** | Dockerfile + Nginx + Compose 生产部署配置 | ✅ |
| **8** | HTML Demo 设计稿（完整 8 页展示） | ✅ |

---

## 12. 附录

### A. 对外命名对照

| 后台技术名 | 对外显示名 | 说明 |
|------------|-----------|------|
| `AISourceContent` | 企业百科内容 | Admin 中可见，前端不暴露 |
| `/ai-source`（已废弃） | `/encyclopedia` | 企业百科页面 URL |
| `SEOMetadata` | 页面 SEO/GEO 元数据 | Admin 中可见 |

### B. 关键设计决策

| 决策 | 结论 | 理由 |
|------|------|------|
| 架构 | 前后端一体（Payload CMS） | AI 爬虫 TTFB 最优，HTML 完整性最高 |
| 风格 | Swiss Modernism 2.0（浅色） | 企业信任感 + 去 AI 化 |
| 信源页面 | 对外称"企业百科" | 访客不觉得刻意，AI 照样抓取 |
| 业务范围 | 仅官网品牌展示 + 内容管理 | 不做 CRM/工单/项目管理 |
| 部署 | Docker 自托管 | 数据自主可控 |
| 安全 | JWT + RBAC + 五层防护 | 安全完备，前后端一体不影响安全性 |

### C. GEO 验证清单

| 验证项 | 命令/方式 |
|--------|-----------|
| SSR 完整 HTML | `curl https://域名` |
| 结构化 JSON | `curl https://域名/api/ai-content` |
| AI 模型摘要 | `curl https://域名/llms.txt` |
| 爬虫规则 | `curl https://域名/robots.txt` |
| 站点地图 | `curl https://域名/sitemap.xml` |
| JSON-LD 嵌入 | 查看页面源码搜索 `application/ld+json` |
| AI 友好 meta | 查看页面源码搜索 `ai-summary` |
