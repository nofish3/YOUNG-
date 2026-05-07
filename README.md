# YOUNG生派（前后端一体化开发基线）

本仓库包含：
- 前端：React + Vite + TypeScript（移动端高保真页面）
- 后端：FastAPI（统一 API、业务服务层、LLM 网关占位）

## 目录结构

```txt
.
├─ src/                  # 前端源码
├─ server/               # 后端源码（FastAPI）
│  ├─ app/
│  │  ├─ api/v1/routes   # 各业务路由
│  │  ├─ services        # 业务服务层
│  │  ├─ llm             # 国产大模型网关适配层
│  │  ├─ schemas         # 通用响应模型
│  │  └─ core/db         # 配置、日志、数据库
│  └─ requirements.txt
└─ docs/
```

## 前端启动

1. 安装依赖
```bash
npm install
```

2. 创建前端环境变量（推荐）
```bash
copy .env.example .env.local
```

建议把 `VITE_API_BASE_URL` 设为：
```txt
VITE_API_BASE_URL=http://127.0.0.1:8001/api/v1
```

3. 启动
```bash
npm run dev
```

## 后端启动（本地开发）

1. 创建虚拟环境并安装依赖
```bash
cd server
python -m venv .venv
.venv\\Scripts\\activate
pip install -r requirements.txt
```

2. 配置环境变量
```bash
copy .env.example .env
```

3. 启动服务
```bash
py -3 -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8001
```

或者直接一键启动（已内置）：
```bash
.\run_dev.ps1
```

4. 健康检查
- `GET http://127.0.0.1:8001/healthz`
- `GET http://127.0.0.1:8001/docs`

## 联调推荐顺序（避免按钮无响应）

1. 先启动后端（`server` 目录）
```bash
.\run_dev.ps1
```

2. 再启动前端（仓库根目录）
```bash
npm run dev
```

3. 打开前端地址后，先访问一次登录页，再点首页功能卡

## API Key 配置（国产模型）

在 `server/.env` 中配置以下字段：

- `LLM_PROVIDER`：`mock` 或 `remote`
- `LLM_BASE_URL`：你的模型网关/厂商接口地址
- `LLM_API_KEY`：通用 API Key（优先）
- `LLM_MODEL`：模型名称
- 可选厂商键位：`QWEN_API_KEY`、`DEEPSEEK_API_KEY`、`GLM_API_KEY`、`MOONSHOT_API_KEY`

说明：

- 线上建议只在后端保存密钥，不要在前端环境变量中保存模型密钥。
- 前端只需要 `VITE_API_BASE_URL` 指向后端 API。

## 当前已落地能力（第一阶段）

- 后端统一响应结构：`code/message/data/request_id`
- 路由前缀：`/api/v1`
- 已覆盖页面对应接口：
  - 认证：`/auth/login`
  - 首页：`/dashboard/home-summary`
  - 医知问答：`/ai/medical-qa`
  - 养生小报童：`/reports/daily-generate`, `/reports/daily-latest`
  - 安眠小侦探：`/sleep/records`, `/sleep/report-generate`
  - 打卡小星球：`/habits`, `/habits/{id}/checkin`, `/habits/stats`
  - 梦乡导航员：`/meditation/scenes`, `/meditation/session/start|end`
  - 日记小阁楼：`/journal/entries`, `/journal/insight-generate`
  - 我的：`/users/me`, `/users/weekly-trend`
- 国产模型网关接口（当前为 mock，可替换真实供应商）

## 技术文档

详见：[docs/YOUNG生派整套开发技术方案.md](/D:/fishwork/docs/YOUNG生派整套开发技术方案.md)
