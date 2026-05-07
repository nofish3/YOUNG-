import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router";

import { appAssets } from "../assets";
import { Card, MobilePage } from "../components/MobilePage";
import { api } from "../services/api";
import { authStore } from "../services/http";

type ProfileData = { nickname: string; goal: string };
type TrendData = { sleep_hours: number; diet: string; exercise_times: number; mood: string };

type PanelKey = "none" | "profile" | "history" | "settings" | "trend";

export function ProfilePage() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState<ProfileData>({ nickname: "Young养生星人", goal: "坚持养生的每一天，遇见更好的自己 🌱" });
  const [trend, setTrend] = useState<TrendData>({ sleep_hours: 7.0, diet: "良好", exercise_times: 3, mood: "稳定" });
  const [panel, setPanel] = useState<PanelKey>("none");
  const [nicknameInput, setNicknameInput] = useState("Young养生星人");
  const [goalInput, setGoalInput] = useState("坚持养生的每一天，遇见更好的自己 🌱");
  const [history, setHistory] = useState<Array<{ mood: string; content: string; created_at?: string }>>([]);
  const [habitStats, setHabitStats] = useState<{ streak_days?: number; total_checkins?: number; week_badges?: number; weekly_badges?: number }>({});
  const [saving, setSaving] = useState(false);
  const [notifyEnabled, setNotifyEnabled] = useState(localStorage.getItem("young_notify") !== "0");
  const [tip, setTip] = useState("");

  useEffect(() => {
    Promise.all([api.profile(), api.weeklyTrend()])
      .then(([p, t]) => {
        const nextProfile = {
          nickname: (p as any).nickname ?? "Young养生星人",
          goal: (p as any).goal ?? "坚持养生的每一天，遇见更好的自己 🌱",
        };
        setProfile(nextProfile);
        setNicknameInput(nextProfile.nickname);
        setGoalInput(nextProfile.goal);
        setTrend({
          sleep_hours: Number((t as any).sleep_hours ?? 7.0),
          diet: (t as any).diet ?? "良好",
          exercise_times: Number((t as any).exercise_times ?? 3),
          mood: (t as any).mood ?? "稳定",
        });
      })
      .catch(() => undefined);
  }, []);

  useEffect(() => {
    api
      .settings()
      .then((s) => {
        const enabled = Boolean((s as any).notify_enabled ?? true);
        setNotifyEnabled(enabled);
      })
      .catch(() => undefined);
  }, []);

  useEffect(() => {
    if (panel === "history" || panel === "trend") {
      api.journalEntries().then((rows) => setHistory((rows as any[]) ?? [])).catch(() => setHistory([]));
      api.habitStats().then((s) => setHabitStats((s as any) ?? {})).catch(() => setHabitStats({}));
      api
        .historySummary()
        .then((s) => setHabitStats((prev) => ({ ...prev, ...(s as any) })))
        .catch(() => undefined);
    }
  }, [panel]);

  const menuItems = useMemo(
    () => [
      { key: "profile", label: "个人资料", icon: appAssets.mascotAvatar, bg: "#ECF9EE" },
      { key: "history", label: "历史记录", icon: appAssets.iconMoon, bg: "#EFF4FF" },
      { key: "reports", label: "我的报告", icon: appAssets.iconBook, bg: "#FFF4DC" },
      { key: "settings", label: "设置", icon: appAssets.iconCloud, bg: "#F2F4F7" },
    ] as const,
    []
  );

  return (
    <MobilePage activeTab="profile">
      <div style={{ padding: "8px 12px 0" }}>
        <div style={{ position: "relative", minHeight: "190px", padding: "18px 6px 0" }}>
          <h1 style={{ margin: 0, fontSize: "28px", lineHeight: 1.08, fontWeight: 800, color: "#245846" }}>我的</h1>
          <p style={{ margin: "8px 0 0", fontSize: "14px", color: "#5E6763" }}>管理你的健康信息与偏好</p>
          <img src={appAssets.mascotNewspaper} alt="小养" style={{ position: "absolute", right: "2px", bottom: "-10px", width: "162px", height: "162px", objectFit: "contain" }} />
        </div>

        <Card style={{ borderRadius: "20px", padding: "14px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "72px 1fr auto", alignItems: "center", gap: "10px" }}>
            <img src={appAssets.mascotAvatar} alt="头像" style={{ width: "66px", height: "66px", borderRadius: "999px" }} />
            <div>
              <div style={{ fontSize: "20px", fontWeight: 700 }}>{profile.nickname}</div>
              <div style={{ marginTop: "6px", fontSize: "14px", color: "#69726D" }}>{profile.goal}</div>
            </div>
            <button onClick={() => setPanel(panel === "profile" ? "none" : "profile")} style={{ border: "none", background: "transparent", color: "#A2A9B0", fontSize: "24px", cursor: "pointer" }}>›</button>
          </div>
        </Card>

        <Card style={{ marginTop: "10px", borderRadius: "20px", padding: "14px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ fontSize: "18px", fontWeight: 700 }}>本周健康趋势</div>
            <button onClick={() => setPanel(panel === "trend" ? "none" : "trend")} style={{ border: "none", background: "transparent", color: "#99A2AA", fontSize: "14px", cursor: "pointer" }}>查看详情 ›</button>
          </div>
          <div style={{ marginTop: "12px", display: "grid", gridTemplateColumns: "repeat(4,1fr)", textAlign: "center", gap: "8px" }}>
            <button onClick={() => navigate("/sleep")} style={{ border: "none", background: "transparent", borderRight: "1px solid rgba(105,114,109,0.16)", cursor: "pointer", padding: 0 }}>
              <img src={appAssets.iconMoon} style={{ width: "36px", height: "36px", objectFit: "contain", marginLeft: "6px" }} />
              <div style={{ marginTop: "4px", fontSize: "15px" }}>睡眠</div>
              <div style={{ fontSize: "16px", lineHeight: 1.2, color: "#3FA75A", fontWeight: 700 }}>{trend.sleep_hours.toFixed(1)}<span style={{ fontSize: "16px" }}>h</span></div>
            </button>
            <button onClick={() => navigate("/health-report")} style={{ border: "none", background: "transparent", borderRight: "1px solid rgba(105,114,109,0.16)", cursor: "pointer", padding: 0 }}>
              <img src={appAssets.iconSproutCup} style={{ width: "36px", height: "36px", objectFit: "contain", marginLeft: "6px" }} />
              <div style={{ marginTop: "4px", fontSize: "15px" }}>饮食</div>
              <div style={{ fontSize: "16px", lineHeight: 1.2, color: "#3FA75A", fontWeight: 700 }}>{trend.diet}</div>
            </button>
            <button onClick={() => navigate("/habit")} style={{ border: "none", background: "transparent", borderRight: "1px solid rgba(105,114,109,0.16)", cursor: "pointer", padding: 0 }}>
              <img src={appAssets.iconSneaker} style={{ width: "36px", height: "36px", objectFit: "contain", marginLeft: "6px" }} />
              <div style={{ marginTop: "4px", fontSize: "15px" }}>运动</div>
              <div style={{ fontSize: "16px", lineHeight: 1.2, color: "#3FA75A", fontWeight: 700 }}>{trend.exercise_times}<span style={{ fontSize: "16px" }}>次</span></div>
            </button>
            <button onClick={() => navigate("/diary")} style={{ border: "none", background: "transparent", cursor: "pointer", padding: 0 }}>
              <img src={appAssets.iconSmile} style={{ width: "36px", height: "36px", objectFit: "contain", marginLeft: "6px" }} />
              <div style={{ marginTop: "4px", fontSize: "15px" }}>情绪</div>
              <div style={{ fontSize: "16px", lineHeight: 1.2, color: "#3FA75A", fontWeight: 700 }}>{trend.mood}</div>
            </button>
          </div>
        </Card>

        <Card style={{ marginTop: "10px", borderRadius: "20px", padding: "8px 12px" }}>
          {menuItems.map((item, idx) => (
            <button
              key={item.key}
              onClick={() => {
                if (item.key === "reports") {
                  navigate("/health-report");
                  return;
                }
                setPanel(panel === item.key ? "none" : (item.key as PanelKey));
              }}
              style={{
                width: "100%",
                height: "54px",
                border: "none",
                borderBottom: idx === menuItems.length - 1 ? "none" : "1px solid rgba(105,114,109,0.16)",
                background: "transparent",
                display: "grid",
                gridTemplateColumns: "24px 1fr auto",
                gap: "8px",
                alignItems: "center",
                textAlign: "left",
                cursor: "pointer",
                fontSize: "16px",
                color: "#2f3835",
              }}
            >
              <span style={{ width: "22px", height: "22px", borderRadius: "999px", background: item.bg, display: "grid", placeItems: "center", overflow: "hidden" }}>
                <img src={item.icon} alt={item.label} style={{ width: "16px", height: "16px", objectFit: "contain" }} />
              </span>
              <span>{item.label}</span>
              <span style={{ color: "#A2A9B0", fontSize: "20px" }}>›</span>
            </button>
          ))}
        </Card>

        {panel === "profile" && (
          <Card style={{ marginTop: "10px", borderRadius: "20px", padding: "12px" }}>
            <div style={{ fontSize: "16px", fontWeight: 700, marginBottom: "8px" }}>编辑资料</div>
            <div style={{ fontSize: "13px", color: "#69726D", marginBottom: "4px" }}>昵称</div>
            <input value={nicknameInput} onChange={(e) => setNicknameInput(e.target.value)} style={{ width: "100%", height: "38px", border: "1px solid #E3E8E4", borderRadius: "10px", padding: "0 10px", fontSize: "14px" }} />
            <div style={{ fontSize: "13px", color: "#69726D", margin: "10px 0 4px" }}>目标</div>
            <input value={goalInput} onChange={(e) => setGoalInput(e.target.value)} style={{ width: "100%", height: "38px", border: "1px solid #E3E8E4", borderRadius: "10px", padding: "0 10px", fontSize: "14px" }} />
            <button
              onClick={async () => {
                setSaving(true);
                setTip("");
                try {
                  const updated = (await api.profileUpdate({ nickname: nicknameInput, goal: goalInput })) as any;
                  setProfile({ nickname: updated.nickname ?? nicknameInput, goal: updated.goal ?? goalInput });
                  setPanel("none");
                  setTip("资料已更新");
                } catch {
                  setTip("保存失败，请稍后重试");
                } finally {
                  setSaving(false);
                }
              }}
              style={{ marginTop: "10px", width: "100%", height: "42px", border: "none", borderRadius: "21px", background: "#57B764", color: "#fff", fontSize: "16px", fontWeight: 700, cursor: "pointer" }}
            >
              {saving ? "保存中..." : "保存资料"}
            </button>
          </Card>
        )}

        {panel === "history" && (
          <Card style={{ marginTop: "10px", borderRadius: "20px", padding: "12px" }}>
            <div style={{ fontSize: "16px", fontWeight: 700, marginBottom: "8px" }}>历史记录</div>
            <div style={{ fontSize: "14px", color: "#5B6761" }}>累计打卡：{habitStats.total_checkins ?? 0} 次 ｜ 连续打卡：{habitStats.streak_days ?? 0} 天</div>
            <div style={{ marginTop: "8px", display: "grid", gap: "8px" }}>
              {(history.length ? history.slice(0, 3) : [{ mood: "暂无", content: "你还没有日记记录，去写下今天的心情吧。" }]).map((h, i) => (
                <div key={i} style={{ border: "1px solid #EEF2EF", borderRadius: "10px", padding: "8px" }}>
                  <div style={{ fontSize: "14px", fontWeight: 700 }}>{h.mood}</div>
                  <div style={{ marginTop: "4px", fontSize: "13px", color: "#69726D" }}>{h.content}</div>
                </div>
              ))}
            </div>
          </Card>
        )}

        {panel === "trend" && (
          <Card style={{ marginTop: "10px", borderRadius: "20px", padding: "12px" }}>
            <div style={{ fontSize: "16px", fontWeight: 700 }}>趋势详情</div>
            <div style={{ marginTop: "8px", fontSize: "14px", color: "#5E6763", lineHeight: 1.7 }}>
              本周你的睡眠时长保持在 {trend.sleep_hours.toFixed(1)}h，运动达标 {trend.exercise_times} 次，饮食状态“{trend.diet}”，情绪“{trend.mood}”。继续保持当前节奏会更稳。
            </div>
            <div style={{ marginTop: "8px", fontSize: "14px", color: "#5E6763" }}>本周勋章：{habitStats.week_badges ?? habitStats.weekly_badges ?? 0} 枚</div>
          </Card>
        )}

        {panel === "settings" && (
          <Card style={{ marginTop: "10px", borderRadius: "20px", padding: "12px" }}>
            <div style={{ fontSize: "16px", fontWeight: 700, marginBottom: "8px" }}>设置</div>
            <button
              onClick={async () => {
                const next = !notifyEnabled;
                setNotifyEnabled(next);
                setTip("");
                try {
                  await api.settingsUpdate({ notify_enabled: next });
                  setTip(next ? "提醒已开启" : "提醒已关闭");
                } catch {
                  setNotifyEnabled(!next);
                  setTip("设置更新失败，请稍后重试");
                }
              }}
              style={{ width: "100%", border: "1px solid #E4EAE5", borderRadius: "10px", background: "#fff", height: "40px", cursor: "pointer", fontSize: "14px", color: "#4B5551" }}
            >
              打卡提醒：{notifyEnabled ? "已开启" : "已关闭"}
            </button>
          </Card>
        )}

        <Card style={{ marginTop: "10px", borderRadius: "20px", padding: "8px 12px" }}>
          <button
            onClick={() => {
              authStore.clear();
              navigate("/");
            }}
            style={{ width: "100%", height: "46px", border: "none", background: "transparent", color: "#E16A5A", fontSize: "16px", fontWeight: 700, cursor: "pointer" }}
          >
            退出登录
          </button>
        </Card>
        {tip && <div style={{ marginTop: "8px", textAlign: "center", fontSize: "12px", color: tip.includes("失败") ? "#D66E6E" : "#5E8F69" }}>{tip}</div>}
      </div>
    </MobilePage>
  );
}
