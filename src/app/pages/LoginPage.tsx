import { useState } from "react";
import { useNavigate } from "react-router";

import { MobilePage, Card } from "../components/MobilePage";
import { api } from "../services/api";

export function LoginPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const onLogin = async () => {
    try {
      setLoading(true);
      setError("");
      await api.login("Young养生星人");
      navigate("/home");
    } catch (e) {
      setError(e instanceof Error ? e.message : "登录失败，请稍后再试");
    } finally {
      setLoading(false);
    }
  };

  const onExperience = async () => {
    try {
      setLoading(true);
      setError("");
      await api.login("体验用户");
      navigate("/home");
    } catch (e) {
      setError(e instanceof Error ? e.message : "进入体验版失败，请稍后再试");
    } finally {
      setLoading(false);
    }
  };

  return (
    <MobilePage>
      <div style={{ padding: "18px 16px" }}>
        <Card style={{ padding: "24px", borderRadius: "24px", textAlign: "center" }}>
          <h1 style={{ margin: 0, color: "#245846", fontSize: "36px", fontWeight: 800 }}>YOUNG生派</h1>
          <p style={{ color: "#69726D", marginTop: "8px", fontSize: "16px" }}>年轻人个性化智能养生指导平台</p>
          <button
            onClick={onLogin}
            disabled={loading}
            style={{
              marginTop: "22px",
              width: "100%",
              height: "52px",
              border: "none",
              borderRadius: "26px",
              background: "#55B765",
              color: "#fff",
              fontWeight: 700,
              fontSize: "22px",
              cursor: "pointer",
            }}
          >
            {loading ? "登录中..." : "微信一键登录"}
          </button>
          <button
            onClick={onExperience}
            disabled={loading}
            style={{
              marginTop: "14px",
              width: "100%",
              height: "52px",
              border: "2px solid #55B765",
              borderRadius: "26px",
              background: "#fff",
              color: "#55B765",
              fontWeight: 700,
              fontSize: "22px",
              cursor: "pointer",
            }}
          >
            先看看体验版
          </button>
          {error ? <p style={{ color: "#d34a4a", marginTop: "10px", fontSize: "12px" }}>{error}</p> : null}
        </Card>
      </div>
    </MobilePage>
  );
}
