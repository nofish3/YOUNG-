import { useState } from "react";
import { useNavigate } from "react-router";

import { appAssets } from "../assets";
import { Card, MobilePage } from "../components/MobilePage";
import { api } from "../services/api";

export function LoginPage() {
  const navigate = useNavigate();
  const [agree, setAgree] = useState(true);
  const [loading, setLoading] = useState(false);
  const [tip, setTip] = useState("");

  const login = async (nickname: string) => {
    if (!agree) {
      setTip("请先勾选用户协议和隐私政策");
      return;
    }
    setLoading(true);
    setTip("");
    try {
      await api.login(nickname);
      navigate("/home");
    } catch {
      setTip("登录失败，请稍后重试");
    } finally {
      setLoading(false);
    }
  };

  return (
    <MobilePage withTabBar={false}>
      <div style={{ padding: "16px 14px 24px" }}>
        <div style={{ marginTop: "18px" }}>
          <h1 style={{ margin: 0, fontSize: "42px", color: "#0D6B4F", letterSpacing: "-0.02em" }}>YOUNG生派</h1>
          <p style={{ margin: "8px 0 0", fontSize: "14px", color: "#5A6460" }}>年轻人个性化智能养生指导平台</p>
        </div>
        <div style={{ textAlign: "center", marginTop: "10px" }}>
          <img src={appAssets.mascotNewspaper} alt="小养" style={{ width: "220px", height: "220px", objectFit: "contain" }} />
        </div>

        <Card style={{ borderRadius: "24px", padding: "14px 12px", textAlign: "center" }}>
          <h2 style={{ margin: 0, fontSize: "22px", color: "#2C3833" }}>欢迎来到 <span style={{ color: "#2E9F56" }}>YOUNG生派</span></h2>
          <p style={{ margin: "8px 0 0", fontSize: "13px", color: "#727A77" }}>小养陪你一起，科学养生，轻松生活</p>
          <div style={{ marginTop: "12px", display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "6px" }}>
            {[
              ["饮食", appAssets.iconSproutCup],
              ["睡眠", appAssets.iconMoon],
              ["运动", appAssets.iconSneaker],
              ["生活", appAssets.iconPlantCup],
            ].map(([name, icon]) => (
              <div key={name} style={{ textAlign: "center" }}>
                <div style={{ width: "48px", height: "48px", margin: "0 auto", borderRadius: "999px", background: "#F6F8F7", display: "grid", placeItems: "center" }}>
                  <img src={icon as string} alt={name as string} style={{ width: "38px", height: "38px", objectFit: "contain" }} />
                </div>
                <div style={{ marginTop: "4px", color: "#505A55", fontSize: "12px" }}>{name}</div>
              </div>
            ))}
          </div>
        </Card>

        <button onClick={() => login("Young养生星人")} disabled={loading || !agree} style={{ marginTop: "14px", width: "100%", height: "48px", border: "none", borderRadius: "24px", background: "#57B764", color: "#fff", fontSize: "18px", fontWeight: 700, cursor: "pointer", opacity: agree ? 1 : 0.6 }}>
          {loading ? "登录中..." : "微信一键登录"}
        </button>
        <button onClick={() => login("体验用户")} disabled={loading || !agree} style={{ marginTop: "8px", width: "100%", height: "48px", border: "2px solid #57B764", borderRadius: "24px", background: "#fff", color: "#57B764", fontSize: "18px", fontWeight: 700, cursor: "pointer", opacity: agree ? 1 : 0.6 }}>
          先看看体验版
        </button>

        <button onClick={() => setAgree((v) => !v)} style={{ marginTop: "12px", border: "none", background: "transparent", color: "#6A7470", fontSize: "12px", display: "flex", alignItems: "center", gap: "8px", marginInline: "auto", cursor: "pointer" }}>
          <span style={{ width: "16px", height: "16px", borderRadius: "999px", border: "1px solid #B4BDB8", background: agree ? "#57B764" : "#fff", color: "#fff", fontSize: "10px", display: "grid", placeItems: "center" }}>{agree ? "✓" : ""}</span>
          我已阅读并同意
          <span
            onClick={(e) => {
              e.stopPropagation();
              setTip("《用户协议》将在测试环境接入完整文本");
            }}
            style={{ color: "#4CA261", textDecoration: "underline" }}
          >
            《用户协议》
          </span>
          和
          <span
            onClick={(e) => {
              e.stopPropagation();
              setTip("《隐私政策》将在测试环境接入完整文本");
            }}
            style={{ color: "#4CA261", textDecoration: "underline" }}
          >
            《隐私政策》
          </span>
        </button>
        {tip && <div style={{ marginTop: "8px", textAlign: "center", color: "#D66E6E", fontSize: "12px" }}>{tip}</div>}
      </div>
    </MobilePage>
  );
}
