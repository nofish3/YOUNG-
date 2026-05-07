import { useEffect, useMemo, useState } from "react";

import { appAssets } from "../assets";
import { Card, MobilePage } from "../components/MobilePage";
import { api } from "../services/api";

const days = [
  { week: "一", date: 20, state: "done" },
  { week: "二", date: 21, state: "done" },
  { week: "三", date: 22, state: "half" },
  { week: "四", date: 23, state: "half" },
  { week: "五", date: 24, state: "none" },
  { week: "六", date: 25, state: "none" },
  { week: "日", date: 26, state: "none" },
  { week: "今天", date: 27, state: "today" },
];

function ProgressDots({ total, done }: { total: number; done: number }) {
  return (
    <div style={{ marginTop: "8px", display: "flex", gap: "8px" }}>
      {new Array(total).fill(0).map((_, i) => (
        <span
          key={i}
          style={{ width: "11px", height: "11px", borderRadius: "999px", background: i < done ? "#63B96A" : "#E0E5E1", display: "inline-block" }}
        />
      ))}
    </div>
  );
}

export function HabitPage() {
  const [waterDone, setWaterDone] = useState(6);
  const [sleepDone, setSleepDone] = useState(5);
  const [habitIds, setHabitIds] = useState<number[]>([]);
  const [oneKeyLoading, setOneKeyLoading] = useState(false);
  const [stats, setStats] = useState<{ streak_days?: number; weekly_badges?: number }>({});
  const [tip, setTip] = useState("");

  const refresh = async () => {
    try {
      const [list, s] = await Promise.all([api.habits(), api.habitStats()]);
      const rows = list as Array<{ id: number; name: string; progress?: string }>;
      setHabitIds(rows.map((r) => r.id));
      const water = rows.find((r) => r.name.includes("水"));
      const sleep = rows.find((r) => r.name.includes("睡"));
      if (water?.progress) setWaterDone(Number(water.progress.split("/")[0]) || 6);
      if (sleep?.progress) setSleepDone(Number(sleep.progress.split("/")[0]) || 5);
      setStats((s as any) ?? {});
    } catch {
      setTip("习惯数据加载失败，当前展示默认数据");
    }
  };

  useEffect(() => {
    refresh();
  }, []);

  const streakDays = useMemo(() => stats.streak_days ?? 12, [stats]);
  const weeklyBadges = useMemo(() => stats.weekly_badges ?? Math.max(1, Math.floor((stats.streak_days ?? 3) / 3)), [stats]);

  return (
    <MobilePage activeTab="home">
      <div style={{ padding: "8px 12px 0" }}>
        <div style={{ position: "relative", minHeight: "182px", padding: "18px 6px 0" }}>
          <h1 style={{ margin: 0, fontSize: "28px", lineHeight: 1.08, fontWeight: 800, color: "#245846" }}>打卡小星球</h1>
          <p style={{ margin: "8px 0 0", fontSize: "14px", color: "#5E6763" }}>养成你的轻养习惯</p>
          <img src={appAssets.mascotDefault} alt="小养" style={{ position: "absolute", right: "4px", bottom: "-10px", width: "152px", height: "152px", objectFit: "contain" }} />
        </div>

        <Card style={{ borderRadius: "20px", padding: "12px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(8,1fr)", textAlign: "center", rowGap: "8px", color: "#5F6763", fontSize: "13px" }}>
            {days.map((d) => <div key={d.week}>{d.week}</div>)}
            {days.map((d) => <div key={d.date} style={{ fontSize: "16px" }}>{d.date}</div>)}
            {days.map((d) => (
              <div key={`${d.date}-${d.state}`} style={{ display: "grid", placeItems: "center" }}>
                <span style={{ width: "28px", height: "28px", borderRadius: "999px", border: d.state === "today" ? "none" : "2px solid #D7DDD8", background: d.state === "done" ? "#61BD69" : d.state === "today" ? "#61BD69" : "#fff", color: "#fff", fontSize: "14px", lineHeight: "28px", textAlign: "center" }}>
                  {d.state === "done" ? "✓" : d.state === "today" ? String(d.date) : ""}
                </span>
              </div>
            ))}
          </div>
          <div style={{ marginTop: "10px", fontSize: "15px", color: "#6A7370" }}>🌱 坚持打卡的每一天，都是更好的自己！</div>
        </Card>

        <Card style={{ marginTop: "10px", borderRadius: "20px", padding: "12px 14px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "68px 1fr auto", alignItems: "center", gap: "10px" }}>
            <div style={{ width: "64px", height: "64px", borderRadius: "999px", background: "#EDF5FF", display: "grid", placeItems: "center", fontSize: "34px" }} aria-label="每日八杯水">🥛</div>
            <div>
              <div style={{ fontSize: "20px", fontWeight: 700 }}>每日八杯水</div>
              <div style={{ marginTop: "4px", fontSize: "15px", color: "#69726D" }}>已完成 {waterDone} / 8 杯</div>
              <ProgressDots total={8} done={waterDone} />
            </div>
            <button
              onClick={async () => {
                try {
                  if (habitIds[0]) await api.habitCheckin(habitIds[0]);
                  setWaterDone((v) => Math.min(8, v + 1));
                  setTip("已完成今日饮水打卡");
                } catch {
                  setTip("打卡失败，请稍后重试");
                }
              }}
              style={{ border: "none", borderRadius: "999px", background: "#EAF7EC", color: "#53A862", padding: "7px 12px", fontWeight: 700, cursor: "pointer", fontSize: "14px" }}
            >
              已打卡
            </button>
          </div>
        </Card>

        <Card style={{ marginTop: "10px", borderRadius: "20px", padding: "12px 14px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "68px 1fr auto", alignItems: "center", gap: "10px" }}>
            <img src={appAssets.iconMoon} alt="23:00前睡觉" style={{ width: "64px", height: "64px", objectFit: "contain", background: "#F2EEFF", borderRadius: "999px" }} />
            <div>
              <div style={{ fontSize: "20px", fontWeight: 700 }}>23:00前睡觉</div>
              <div style={{ marginTop: "4px", fontSize: "15px", color: "#69726D" }}>已完成 {sleepDone} / 7 天</div>
              <ProgressDots total={7} done={sleepDone} />
            </div>
            <button
              onClick={async () => {
                try {
                  if (habitIds[1]) await api.habitCheckin(habitIds[1]);
                  setSleepDone((v) => Math.min(7, v + 1));
                  setTip("已完成今日睡眠打卡");
                } catch {
                  setTip("打卡失败，请稍后重试");
                }
              }}
              style={{ border: "none", borderRadius: "999px", background: "#EAF7EC", color: "#53A862", padding: "7px 12px", fontWeight: 700, cursor: "pointer", fontSize: "14px" }}
            >
              已打卡
            </button>
          </div>
        </Card>

        <Card style={{ marginTop: "10px", borderRadius: "20px", padding: "12px", border: "2px dashed rgba(143,203,143,0.45)", background: "rgba(255,255,255,0.9)" }}>
          <button
            onClick={async () => {
              const name = window.prompt("请输入新习惯名称", "晚饭后散步20分钟")?.trim();
              if (!name) return;
              try {
                await api.habitCreate({ name, target: "每日1次" });
                await refresh();
                setTip("新习惯已添加");
              } catch {
                setTip("新增习惯失败，请稍后再试");
              }
            }}
            style={{ width: "100%", border: "none", background: "transparent", padding: 0, cursor: "pointer" }}
          >
            <div style={{ display: "grid", gridTemplateColumns: "68px 1fr auto", alignItems: "center", gap: "10px" }}>
              <div style={{ width: "64px", height: "64px", borderRadius: "999px", background: "#EDF7EC", display: "grid", placeItems: "center", fontSize: "34px", color: "#5AB264" }}>+</div>
              <div><div style={{ fontSize: "20px", fontWeight: 700, textAlign: "left" }}>新增打卡习惯</div><div style={{ marginTop: "4px", fontSize: "14px", color: "#707976", textAlign: "left" }}>自定义你的轻养习惯</div></div>
              <span style={{ color: "#A1A9A3", fontSize: "22px" }}>›</span>
            </div>
          </button>
        </Card>

        <button
          onClick={async () => {
            try {
              setOneKeyLoading(true);
              if (habitIds.length > 0) {
                await api.habitCheckinAll();
              }
              setWaterDone((v) => Math.min(8, v + 1));
              setSleepDone((v) => Math.min(7, v + 1));
              await refresh();
              setTip("今日一键打卡完成");
            } catch {
              setTip("一键打卡失败，请稍后重试");
            } finally {
              setOneKeyLoading(false);
            }
          }}
          style={{ marginTop: "12px", width: "100%", height: "50px", border: "none", borderRadius: "25px", background: "#57B764", color: "#fff", fontSize: "18px", fontWeight: 700, cursor: "pointer" }}
        >
          {oneKeyLoading ? "打卡中..." : "✓ 今日一键打卡"}
        </button>
        {tip && <div style={{ marginTop: "8px", textAlign: "center", fontSize: "12px", color: "#5E8F69" }}>{tip}</div>}

        <div style={{ marginTop: "12px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
          <Card style={{ borderRadius: "18px", padding: "12px", background: "#FFFDF7", position: "relative" }}>
            <button
              onClick={() => setTip(`已连续打卡 ${streakDays} 天，继续保持！`)}
              style={{ position: "absolute", inset: 0, border: "none", background: "transparent", cursor: "pointer" }}
              aria-label="连续打卡详情"
            />
            <div style={{ display: "grid", gridTemplateColumns: "1fr 66px", gap: "4px", alignItems: "center" }}>
              <div>
                <div style={{ fontSize: "14px", color: "#2E3432", display: "flex", alignItems: "center", gap: "3px" }}>连续打卡 <span style={{ fontSize: "15px" }}>🔥</span></div>
                <div style={{ marginTop: "6px", display: "flex", alignItems: "baseline", gap: "3px", whiteSpace: "nowrap" }}>
                  <span style={{ color: "#F4A52C", fontSize: "50px", fontWeight: 700, lineHeight: 1 }}>{streakDays}</span>
                  <span style={{ color: "#2D3532", fontSize: "16px", fontWeight: 600 }}>天</span>
                </div>
              </div>
              <img src={appAssets.iconPlantCup} alt="连续打卡" style={{ width: "60px", height: "60px", objectFit: "contain", justifySelf: "end" }} />
            </div>
            <div style={{ marginTop: "3px", fontSize: "13px", color: "#747D78" }}>继续加油，养成习惯！</div>
          </Card>
          <Card style={{ borderRadius: "18px", padding: "12px", background: "#F6F9FF", position: "relative" }}>
            <button
              onClick={() => setTip(`本周获得 ${weeklyBadges} 枚勋章，继续加油！`)}
              style={{ position: "absolute", inset: 0, border: "none", background: "transparent", cursor: "pointer" }}
              aria-label="本周勋章详情"
            />
            <div style={{ display: "grid", gridTemplateColumns: "1fr 66px", gap: "4px", alignItems: "center" }}>
              <div>
                <div style={{ fontSize: "14px", color: "#2E3432", display: "flex", alignItems: "center", gap: "3px" }}>本周勋章 <span style={{ fontSize: "15px" }}>🏅</span></div>
                <div style={{ marginTop: "6px", display: "flex", alignItems: "baseline", gap: "3px", whiteSpace: "nowrap" }}>
                  <span style={{ color: "#4F87E4", fontSize: "50px", fontWeight: 700, lineHeight: 1 }}>{weeklyBadges}</span>
                  <span style={{ color: "#2D3532", fontSize: "16px", fontWeight: 600 }}>枚</span>
                </div>
              </div>
              <img src={appAssets.iconPlanet} alt="勋章" style={{ width: "60px", height: "60px", objectFit: "contain", justifySelf: "end" }} />
            </div>
            <div style={{ marginTop: "3px", fontSize: "13px", color: "#747D78" }}>超过58%的小养星球居民</div>
          </Card>
        </div>
      </div>
    </MobilePage>
  );
}
