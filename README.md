# vue-project-template

> 为 `vue` 项目开发而搭建的一套 `vite` 基础配置，在此配置上进行扩展，支持 ts，推荐使用 vs code 编辑器

## 目录按如下

```
├── build                                       // vite启动，打包等配置文件
├── config                                      // 其它一些配置
├── dist                                        // 打包后的目录
├── src                                         // 源码
│   ├── apis                                    // 接口管理
│   ├── components                              // 组件
│   ├── styles                                  // 全局样式
│   ├── router                                  // vue路由配置
│   ├── store                                   // vuex配置
│   ├── utils                                   // 工具函数
│   ├── types                                   // ts类型声明
│   ├── pages                                   // 页面级组件
│   ├── static                                  // 静态资源
│   ├── App.vue                                 // 根组件文件
│   ├── index.ts                                // 入口文件
│── index.html                                  // 模板html文件
├── tsconfig.json                               // ts编译配置文件
```

## Get Started

Install [`node >= 22.2.1`](https://nodejs.org)

## Development

1. Create or update `.env.development` in the project **envs** directory:

```bash
VITE_DEV_SERVER_PORT=5000
# VITE_ENABLE_DEV_API_PROXY=true
```

2. Enable pnpm (via corepack) and install dependencies:

```bash
corepack prepare pnpm@latest --activate
corepack enable pnpm
pnpm install
```

3. Start dev server:

```bash
pnpm dev
```

## Build

Pick **one** build target per deployment; do not mix SPA and single-spa output in the same `dist/`.

### Nginx

```bash
export VUE_APP_API_BASE=https://api.dev.msrestapi.com/po-plan/poplan/api
pnpm install --prod --frozen-lockfile --ignore-scripts
pnpm build

# Copy the output to the nginx html folder
cp -r dist/ /nginx/html/
```

### Docker

The example below builds the **SPA** target. To build the single-spa micro-frontend instead, replace `pnpm build` with `pnpm build-single-spa` and set `VUE_APP_SINGLE_SPA=true`.

```dockerfile
FROM node:lts-alpine AS builder

ENV VUE_APP_API_BASE=/api

WORKDIR /app
COPY package.json pnpm-lock.yaml /app/
COPY . /app
RUN corepack enable pnpm && \
  pnpm install --prod --frozen-lockfile --ignore-scripts && \
  pnpm build


FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
EXPOSE 80
```
