# YOUNG生派整套开发技术方案（前后端 + 国产大模型）

## 1. 目标与范围

- 目标：将当前高保真前端原型升级为可运行的完整产品。
- 范围：登录、首页、医知小精灵、养生小报童、安眠小侦探、打卡小星球、梦乡导航员、日记小阁楼、我的（共 9 页）。
- 原则：先闭环再优化；先本地与测试环境；仅接入国产模型。

## 2. 架构总览

- 前端：React + Vite + TypeScript
- 后端：FastAPI + Pydantic + SQLAlchemy + Alembic
- 数据库：开发 SQLite，测试环境 PostgreSQL
- 模型接入：后端统一 `LLMGateway`
- 第二阶段扩展：Redis（缓存/限流/异步状态）

## 3. 后端分层设计

- `app/api/v1`：路由层，参数校验与响应封装
- `app/services`：业务层（报告、睡眠、打卡、日记、问答）
- `app/llm`：模型网关层（任务类型路由、参数、重试、降级）
- `app/schemas`：统一响应模型与 DTO
- `app/core`：配置、日志、鉴权、异常
- `app/db`：数据库连接与会话管理

## 4. 已落地接口（阶段 A 基线）

- 认证
  - `POST /api/v1/auth/login`
- 首页
  - `GET /api/v1/dashboard/home-summary`
- 医知
  - `POST /api/v1/ai/medical-qa`
- 养生小报童
  - `POST /api/v1/reports/daily-generate`
  - `GET /api/v1/reports/daily-latest`
- 安眠
  - `POST /api/v1/sleep/records`
  - `POST /api/v1/sleep/report-generate`
- 打卡
  - `GET /api/v1/habits`
  - `POST /api/v1/habits`
  - `POST /api/v1/habits/{id}/checkin`
  - `GET /api/v1/habits/stats`
- 梦乡
  - `GET /api/v1/meditation/scenes`
  - `POST /api/v1/meditation/session/start`
  - `POST /api/v1/meditation/session/end`
- 日记
  - `POST /api/v1/journal/entries`
  - `GET /api/v1/journal/entries`
  - `POST /api/v1/journal/insight-generate`
- 我的
  - `GET /api/v1/users/me`
  - `PATCH /api/v1/users/me`
  - `GET /api/v1/users/weekly-trend`

## 5. 国产大模型接入规划

### 5.1 网关规范

- 唯一入口：`LLMGateway.generate(task_type, payload)`
- 统一能力：
  - 超时控制
  - 重试与熔断
  - 输出 JSON Schema 校验
  - 内容安全过滤
  - 降级模板兜底

### 5.2 任务类型映射

- `medical_qa`：健康问答（含免责声明）
- `daily_report`：日建议生成（状态分与四维建议）
- `journal_insight`：日记总结（情绪归纳/感恩/明日目标）
- 二期可加：
  - `sleep_advice`
  - `habit_coach`
  - `meditation_script`

## 6. 数据模型规划（下一步）

- `users`
- `sleep_records`
- `daily_reports`
- `habits`
- `habit_checkins`
- `journal_entries`
- `ai_generations`（模型审计日志）

## 7. 前端接入规范

- 新增：`src/app/services/http.ts` 与 `src/app/services/api.ts`
- 规范：
  - 所有页面通过 `api.ts` 请求后端
  - 错误统一处理（提示 + 降级文案）
  - 保持中文文案统一，不出现乱码

## 8. 测试环境优先实施

### 阶段 A（已完成基础搭建）
- FastAPI 骨架
- 统一响应
- 九页面接口基线
- 前端 API 客户端骨架

### 阶段 B（核心闭环）
- 落库与 Alembic 迁移
- 鉴权中间件与刷新机制
- 接入国产模型正式 API
- 前端页面切换真实接口

### 阶段 C（测试环境与质量）
- 测试环境部署（后端 + 前端）
- API 集成测试、关键流程 E2E
- 日志、限流、缓存、告警

## 9. 预期效果

- 产品层面：9 页流程可完整演示并可持久化
- 体验层面：页面保持高保真视觉，同时具备真实交互与数据
- 架构层面：国产模型可替换、可灰度、可观测
- 交付层面：具备上线前验证的测试环境
