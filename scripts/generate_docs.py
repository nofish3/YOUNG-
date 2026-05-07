from pathlib import Path

from docx import Document
from docx.oxml.ns import qn
from docx.shared import Pt


def set_style(doc: Document) -> None:
    style = doc.styles["Normal"]
    style.font.name = "微软雅黑"
    style._element.rPr.rFonts.set(qn("w:eastAsia"), "微软雅黑")
    style.font.size = Pt(10.5)


def add_title(doc: Document, text: str) -> None:
    p = doc.add_paragraph()
    run = p.add_run(text)
    run.bold = True
    run.font.name = "微软雅黑"
    run._element.rPr.rFonts.set(qn("w:eastAsia"), "微软雅黑")
    run.font.size = Pt(18)


def add_h1(doc: Document, text: str) -> None:
    p = doc.add_paragraph()
    run = p.add_run(text)
    run.bold = True
    run.font.name = "微软雅黑"
    run._element.rPr.rFonts.set(qn("w:eastAsia"), "微软雅黑")
    run.font.size = Pt(14)


def add_h2(doc: Document, text: str) -> None:
    p = doc.add_paragraph()
    run = p.add_run(text)
    run.bold = True
    run.font.name = "微软雅黑"
    run._element.rPr.rFonts.set(qn("w:eastAsia"), "微软雅黑")
    run.font.size = Pt(12)


def add_para(doc: Document, text: str) -> None:
    doc.add_paragraph(text)


def add_bullets(doc: Document, items: list[str]) -> None:
    for item in items:
        doc.add_paragraph(item, style="List Bullet")


def build_prd(path: Path) -> None:
    doc = Document()
    set_style(doc)

    add_title(doc, "YOUNG生派 产品需求文档（PRD）- 详细版")
    add_para(doc, "版本：V1.2（可执行评审版）")
    add_para(doc, "日期：2026-05-06")
    add_para(doc, "文档目标：面向产品、设计、研发、测试和运营，定义可直接实施的完整需求。")

    add_h1(doc, "1. 产品背景、定位与目标")
    add_para(doc, "YOUNG生派是一款面向年轻用户的轻健康管理应用，聚焦“记录-分析-行动-反馈”的日常闭环。")
    add_bullets(
        doc,
        [
            "定位：年轻人个性化智能养生指导平台。",
            "核心价值：把复杂建议转化为可执行动作，降低坚持成本。",
            "产品边界：提供健康管理建议，不提供医疗诊断与处方。",
            "目标用户：18-35 岁、作息不规律、压力较高、习惯碎片化的人群。",
        ],
    )

    add_h1(doc, "2. 指标体系与成功标准")
    add_h2(doc, "2.1 业务目标")
    add_bullets(
        doc,
        [
            "9个页面核心流程在测试环境完整闭环。",
            "关键数据全链路可写入、可回显、可追溯。",
            "国产大模型在问答/建议/总结场景稳定输出。",
        ],
    )
    add_h2(doc, "2.2 指标口径")
    add_bullets(
        doc,
        [
            "激活率：首次登录后24小时内完成至少1项记录。",
            "留存率：D1、D7、D30。",
            "完成率：打卡完成率、睡眠记录提交率、日报查看率。",
            "AI质量：建议采纳率、模型降级率、用户主观评分。",
            "稳定性：接口错误率、页面错误率、平均响应时延。",
        ],
    )

    add_h1(doc, "3. 用户角色与使用场景")
    add_bullets(
        doc,
        [
            "行动型用户：重视计划执行和趋势反馈。",
            "探索型用户：重视问答与知识获取。",
            "记录型用户：重视睡眠、情绪与日记沉淀。",
        ],
    )
    add_para(doc, "关键路径：登录 -> 首页 -> 核心任务（问答/打卡/睡眠/日记）-> 查看反馈 -> 次日复访。")

    add_h1(doc, "4. 功能需求（页面级）")
    modules = [
        ("登录页", ["支持模拟微信登录与体验入口。", "登录成功后写入令牌并跳转首页。", "登录失败可重试并显示原因。"]),
        ("首页", ["展示问候语、功能入口矩阵、今日宜建议。", "支持加载态/空态/错态/成功态。", "支持跳转所有业务页面。"]),
        ("医知小精灵", ["输入健康问题，输出分析+建议+免责声明。", "急症关键词触发就医提示。", "模型失败自动降级。"]),
        ("养生小报童", ["展示状态分、状态解析、四类建议卡。", "支持生成新日报与查看最近日报。", "内容由模型与规则联合生成。"]),
        ("安眠小侦探", ["录入睡眠字段并落库。", "生成评分、摘要、建议列表。", "支持结果回看。"]),
        ("打卡小星球", ["管理习惯列表并打卡。", "同习惯同日幂等打卡。", "输出连续天数与周激励指标。"]),
        ("梦乡导航员", ["选择场景与时长。", "支持会话开始/结束记录。", "后续可扩展音频播放链路。"]),
        ("日记小阁楼", ["记录情绪、正文、标签。", "输出情绪总结、感恩、明日目标。", "支持历史列表回看。"]),
        ("我的", ["展示个人资料与周趋势。", "支持更新昵称与目标。", "后续扩展报告中心与设置。"]),
    ]
    for name, items in modules:
        add_h2(doc, name)
        add_bullets(doc, items)

    add_h1(doc, "5. 字段与规则（关键约束）")
    add_bullets(
        doc,
        [
            "睡眠记录：日期、入睡时间、起床时间、夜醒次数必填。",
            "日记正文：允许空文本但建议最少5字；标签可多选。",
            "问答输入：最短1字，最长200字。",
            "模型输出必须包含预定义字段，缺失时走降级模板。",
            "所有页面必须展示中文，不允许乱码和占位符文本。",
        ],
    )

    add_h1(doc, "6. 埋点、报表与运营需求")
    add_bullets(
        doc,
        [
            "埋点事件：曝光、点击、提交、成功、失败、降级。",
            "关键事件：login_success、medical_qa_submit、sleep_report_generated、habit_checkin_success、journal_saved。",
            "核心报表：留存漏斗、习惯完成率、建议采纳率、错误热力图。",
            "运营动作：低活跃用户提醒、连续打卡激励、睡前冥想引导。",
        ],
    )

    add_h1(doc, "7. 验收用例与上线门槛")
    add_bullets(
        doc,
        [
            "端到端流程全通：登录、问答、日报、睡眠、打卡、日记、我的。",
            "模型异常不影响主流程；可见降级提示。",
            "关键数据刷新后可回显。",
            "移动端视觉符合当前设计基线。",
            "测试环境完成一轮回归并无阻塞缺陷。",
        ],
    )

    add_h1(doc, "8. 版本路线图")
    add_bullets(
        doc,
        [
            "V1：闭环可演示（当前目标）。",
            "V1.5：模型质量优化、趋势图增强、提醒机制。",
            "V2：RAG知识库、可穿戴数据接入、个性化计划编排。",
        ],
    )

    doc.save(path)


def build_tsd(path: Path) -> None:
    doc = Document()
    set_style(doc)

    add_title(doc, "YOUNG生派 技术实现文档（TSD）- 详细版")
    add_para(doc, "版本：V1.2（实施指导版）")
    add_para(doc, "日期：2026-05-06")

    add_h1(doc, "1. 技术架构总览")
    add_bullets(
        doc,
        [
            "前端：React 18 + Vite + TypeScript，页面组件化与服务层解耦。",
            "后端：FastAPI 分层架构（Router/Service/Repository/LLM）。",
            "数据库：开发期 SQLite，目标 PostgreSQL。",
            "缓存与队列规划：Redis + 异步任务队列（二期）。",
            "模型治理：统一网关、结构校验、失败降级、审计日志。",
        ],
    )

    add_h1(doc, "2. 前端实现方案")
    add_bullets(
        doc,
        [
            "目录分层：pages、components、services。",
            "HTTP层：统一请求封装，自动携带 token，401 自动 refresh 一次。",
            "状态管理：当前轻量本地状态；后续可引入 Zustand。",
            "页面规范：四态渲染（加载/空/错/成功）+ 可回退交互。",
            "国际化策略：当前仅中文，后续预留 i18n 扩展点。",
        ],
    )

    add_h1(doc, "3. 后端实现方案")
    add_bullets(
        doc,
        [
            "统一入口：main.py（CORS、中间件、异常处理、健康检查）。",
            "路由层：按业务域拆分，统一前缀 /api/v1。",
            "服务层：承载业务规则，屏蔽数据访问细节。",
            "仓储层：统一数据库操作与幂等策略。",
            "响应层：统一 code/message/data/request_id 结构。",
        ],
    )

    add_h1(doc, "4. 数据模型与迁移")
    add_bullets(
        doc,
        [
            "实体：users、sleep_records、daily_reports、habits、habit_checkins、journal_entries、ai_generations。",
            "迁移：Alembic 首版脚本初始化表结构。",
            "约束：核心业务字段非空，JSON 字段用于结构化扩展。",
            "演进：从 SQLite 平滑迁移到 PostgreSQL，补充索引和唯一约束。",
        ],
    )

    add_h1(doc, "5. 鉴权、安全与合规")
    add_bullets(
        doc,
        [
            "鉴权：JWT Access + Refresh 双令牌。",
            "安全：输入校验、接口限流、敏感词审查、错误脱敏。",
            "合规：医疗相关内容默认免责声明，不输出诊断与处方。",
            "审计：AI调用上下文入库，支持追踪与复盘。",
        ],
    )

    add_h1(doc, "6. 国产大模型接入设计")
    add_bullets(
        doc,
        [
            "唯一入口：LLMGateway.generate(task_type, payload)。",
            "任务类型：medical_qa、daily_report、journal_insight、sleep_advice。",
            "Provider 适配：支持切换不同国产模型厂商。",
            "稳定性：超时、重试、结构化校验、降级模板。",
            "质量治理：Prompt版本管理、离线评测集、线上抽样复核。",
        ],
    )

    add_h1(doc, "7. 接口清单与契约要求")
    add_bullets(
        doc,
        [
            "认证：/auth/login、/auth/refresh。",
            "首页：/dashboard/home-summary。",
            "问答：/ai/medical-qa。",
            "日报：/reports/daily-generate、/reports/daily-latest。",
            "睡眠：/sleep/records、/sleep/report-generate。",
            "打卡：/habits、/habits/{id}/checkin、/habits/stats。",
            "日记：/journal/entries、/journal/insight-generate。",
            "冥想：/meditation/scenes、/meditation/session/start、/meditation/session/end。",
            "我的：/users/me、/users/weekly-trend。",
        ],
    )

    add_h1(doc, "8. 测试策略与质量保障")
    add_bullets(
        doc,
        [
            "单元测试：Service/Repository逻辑。",
            "集成测试：API + DB + 鉴权全链路。",
            "契约测试：模型输出字段与类型校验。",
            "前端回归：关键页面四态与主流程截图回归。",
            "发布门槛：构建通过、冒烟通过、关键接口无阻塞缺陷。",
        ],
    )

    add_h1(doc, "9. 部署拓扑与运维规划")
    add_bullets(
        doc,
        [
            "开发：本地前后端分离启动。",
            "测试：Docker Compose（frontend/backend/postgres/redis）。",
            "生产建议：Nginx网关 + 多实例后端 + 托管数据库 + 对象存储。",
            "可观测性：日志聚合、指标看板、告警策略、链路追踪。",
            "容量规划：按日活分阶段扩容，优先优化热点接口与模型调用成本。",
        ],
    )

    add_h1(doc, "10. 技术路线图（当前 + 未来）")
    add_bullets(
        doc,
        [
            "当前：实现可演示闭环，保证稳定与可追溯。",
            "短期：模型质量优化、数据库升级、缓存接入。",
            "中期：异步任务体系、推荐策略、A/B实验平台。",
            "长期：RAG知识库、个性化编排引擎、全链路智能运营。",
        ],
    )

    doc.save(path)


if __name__ == "__main__":
    root = Path(r"D:\fishwork\docs")
    root.mkdir(parents=True, exist_ok=True)
    prd = root / "YOUNG_PRD.docx"
    tsd = root / "YOUNG_TSD.docx"
    build_prd(prd)
    build_tsd(tsd)
    print(prd)
    print(tsd)
