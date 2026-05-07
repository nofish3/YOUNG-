import { useState } from "react";

import { appAssets } from "../assets";
import { Card, MobilePage } from "../components/MobilePage";
import { api } from "../services/api";

const tags = [
  { text: "失眠怎么办", bg: "#EEF8EF", color: "#3C9C56" },
  { text: "经常头痛", bg: "#F8F1E2", color: "#D18A22" },
  { text: "肠胃不适", bg: "#EAF1FF", color: "#5D84D6" },
  { text: "免疫力低下", bg: "#EFEFFD", color: "#8C88D8" },
];

export function MedicalPage() {
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState("经常犯困可能与睡眠不足、作息不规律、营养缺乏或压力过大有关，建议先从生活习惯入手调整。");
  const [suggestions, setSuggestions] = useState("保持规律作息，保证7-8小时睡眠；适当午休不超过30分钟；多晒太阳，适量运动，均衡饮食。");
  const [myQuestion, setMyQuestion] = useState("最近总是犯困怎么办？");
  const [tip, setTip] = useState("");

  const onSearch = async () => {
    const raw = question.trim();
    if (!raw) return;
    setLoading(true);
    setTip("");
    try {
      const res = (await api.medicalQa(raw)) as { analysis?: string; suggestions?: string[] };
      setMyQuestion(raw);
      if (res.analysis) setAnalysis(res.analysis);
      if (res.suggestions?.length) setSuggestions(res.suggestions.join("；"));
      setTip("已为你更新解答");
    } catch {
      setTip("问答服务暂时不可用，请稍后重试");
    } finally {
      setLoading(false);
    }
  };

  return (
    <MobilePage activeTab="home">
      <div style={{ padding: "8px 12px 0" }}>
        <div style={{ position: "relative", minHeight: "190px", padding: "18px 6px 0" }}>
          <h1 style={{ margin: 0, fontSize: "24px", lineHeight: 1.08, fontWeight: 800, color: "#245846" }}>医知小精灵</h1>
          <p style={{ margin: "8px 0 0", fontSize: "14px", color: "#5E6763" }}>智能健康问答</p>
          <img src={appAssets.mascotNewspaper} alt="小养" style={{ position: "absolute", right: "2px", bottom: "-10px", width: "162px", height: "162px", objectFit: "contain" }} />
        </div>

        <Card style={{ borderRadius: "20px", padding: "12px 14px", display: "grid", gridTemplateColumns: "28px 1fr auto", alignItems: "center", gap: "10px" }}>
          <span style={{ color: "#7A8188", fontSize: "24px" }}>⌕</span>
          <input value={question} onChange={(e) => setQuestion(e.target.value)} placeholder="输入健康问题，如“睡眠不好怎么办？”" style={{ border: "none", outline: "none", fontSize: "14px", color: "#5f666b", background: "transparent" }} />
          <button onClick={onSearch} disabled={loading} style={{ border: "none", background: "#EEF8EF", color: "#56AC64", borderRadius: "999px", padding: "8px 16px", fontSize: "14px", fontWeight: 700, cursor: "pointer" }}>
            {loading ? "搜索中" : "搜索"}
          </button>
        </Card>

        <Card style={{ marginTop: "10px", borderRadius: "20px", padding: "14px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "16px", fontWeight: 700 }}><span style={{ fontSize: "22px" }}>🔥</span>热门问题</div>
          <div style={{ marginTop: "12px", display: "flex", flexWrap: "wrap", gap: "8px" }}>
            {tags.map((t) => (
              <button key={t.text} onClick={() => setQuestion(t.text)} style={{ border: "none", borderRadius: "999px", background: t.bg, color: t.color, fontSize: "14px", padding: "8px 14px", cursor: "pointer" }}>
                {t.text}
              </button>
            ))}
          </div>
        </Card>

        <Card style={{ marginTop: "10px", borderRadius: "20px", padding: "14px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "16px", fontWeight: 700 }}>
              <span style={{ width: "22px", height: "22px", borderRadius: "999px", background: "#EAF7EC", color: "#54AC62", display: "grid", placeItems: "center", fontSize: "14px" }}>?</span>
              我的提问
            </div>
            <span style={{ fontSize: "14px", color: "#A4ACB4" }}>刚刚 ›</span>
          </div>
          <div style={{ marginTop: "8px", fontSize: "16px", color: "#444D49" }}>{myQuestion}</div>
        </Card>

        <Card style={{ marginTop: "10px", borderRadius: "20px", padding: "14px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "16px", fontWeight: 700 }}>
            <img src={appAssets.mascotAvatar} alt="小养" style={{ width: "24px", height: "24px" }} />
            小养为你解答
          </div>
          <div style={{ marginTop: "10px", border: "1px solid rgba(105,114,109,0.14)", borderRadius: "14px", padding: "12px" }}>
            <div style={{ fontSize: "16px", color: "#39A55A", fontWeight: 700 }}>健康分析</div>
            <p style={{ margin: "8px 0 0", fontSize: "14px", color: "#626A68", lineHeight: 1.7 }}>{analysis}</p>
            <div style={{ marginTop: "12px", borderTop: "1px solid rgba(105,114,109,0.12)", paddingTop: "10px" }}>
              <div style={{ fontSize: "16px", color: "#D9A11D", fontWeight: 700 }}>建议</div>
              <p style={{ margin: "8px 0 0", fontSize: "14px", color: "#626A68", lineHeight: 1.7 }}>{suggestions}</p>
            </div>
          </div>
          <div style={{ marginTop: "10px", fontSize: "12px", color: "#A3AAA4" }}>此回答仅供参考，不能替代专业医疗建议，如症状持续请及时就医。</div>
        </Card>
        {tip && <div style={{ marginTop: "8px", textAlign: "center", fontSize: "12px", color: "#5E8F69" }}>{tip}</div>}

        <Card style={{ marginTop: "10px", borderRadius: "20px", padding: "14px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "16px", fontWeight: 700 }}>
              <span style={{ color: "#4AA75D" }}>📗</span>
              相关科普
            </div>
            <button
              onClick={() => setTip("更多科普内容将于下一版开放")}
              style={{ color: "#9BA3AB", fontSize: "14px", border: "none", background: "transparent", cursor: "pointer" }}
            >
              更多 ›
            </button>
          </div>
          <div style={{ marginTop: "10px", display: "grid", gap: "10px" }}>
            {[
              { title: "为什么春困更容易发生？", desc: "了解春季困倦的科学原因与改善方法", img: appAssets.iconMoon },
              { title: "提神醒脑的5个小习惯", desc: "日常简单易行，帮你告别疲惫", img: appAssets.iconSneaker },
            ].map((item) => (
              <button
                key={item.title}
                onClick={() => {
                  setQuestion(item.title);
                  setTip("已填入问题，点击上方“搜索”可继续问答");
                }}
                style={{ width: "100%", border: "none", background: "transparent", padding: 0, cursor: "pointer", textAlign: "left" }}
              >
                <div style={{ display: "grid", gridTemplateColumns: "66px 1fr auto", gap: "10px", alignItems: "center", borderTop: "1px solid rgba(105,114,109,0.12)", paddingTop: "10px" }}>
                <div style={{ width: "62px", height: "46px", borderRadius: "10px", background: "#EDF2FF", display: "grid", placeItems: "center" }}>
                  <img src={item.img} alt={item.title} style={{ width: "38px", height: "38px", objectFit: "contain" }} />
                </div>
                <div>
                  <div style={{ fontSize: "15px", fontWeight: 700, color: "#202725" }}>{item.title}</div>
                  <div style={{ marginTop: "4px", fontSize: "12px", color: "#6A7470" }}>{item.desc}</div>
                </div>
                <span style={{ color: "#A6AFB4", fontSize: "18px" }}>›</span>
                </div>
              </button>
            ))}
          </div>
        </Card>
      </div>
    </MobilePage>
  );
}
