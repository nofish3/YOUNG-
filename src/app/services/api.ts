import { authStore, httpGet, httpPatch, httpPost } from "./http";

export const api = {
  async login(nickname: string) {
    const data = await httpPost<{ access_token: string; refresh_token: string; token_type: string; nickname: string }>(
      "/auth/login",
      { nickname }
    );
    authStore.setTokens(data.access_token, data.refresh_token);
    return data;
  },
  homeSummary: () => httpGet("/dashboard/home-summary"),
  medicalQa: (question: string) => httpPost("/ai/medical-qa", { question }),
  dailyReportGenerate: (payload: { sleep_hours: number; mood: string; exercise_minutes: number }) =>
    httpPost("/reports/daily-generate", payload),
  dailyReportLatest: () => httpGet("/reports/daily-latest"),
  sleepRecordCreate: (payload: { date: string; bedtime: string; wakeup_time: string; wake_count: number; remark?: string }) =>
    httpPost("/sleep/records", payload),
  sleepReportGenerate: (payload: { date: string; bedtime: string; wakeup_time: string; wake_count: number; remark?: string }) =>
    httpPost("/sleep/report-generate", payload),
  habits: () => httpGet("/habits"),
  habitCreate: (payload: { name: string; target: string }) => httpPost("/habits", payload),
  habitCheckin: (habitId: number) => httpPost(`/habits/${habitId}/checkin`, {}),
  habitCheckinAll: () => httpPost("/habits/checkin-all", {}),
  habitStats: () => httpGet("/habits/stats"),
  journalEntries: () => httpGet("/journal/entries"),
  journalCreate: (payload: { mood: string; content: string; tags: string[] }) => httpPost("/journal/entries", payload),
  journalInsight: (payload: { mood: string; content: string; tags: string[] }) => httpPost("/journal/insight-generate", payload),
  profile: () => httpGet("/users/me"),
  profileUpdate: (payload: { nickname?: string; goal?: string }) => httpPatch("/users/me", payload),
  weeklyTrend: () => httpGet("/users/weekly-trend"),
  historySummary: () => httpGet("/users/history-summary"),
  settings: () => httpGet("/users/settings"),
  settingsUpdate: (payload: { notify_enabled?: boolean }) => httpPatch("/users/settings", payload),
  meditationScenes: () => httpGet("/meditation/scenes"),
  meditationStart: (payload: { scene: string; duration_minutes: number }) => httpPost("/meditation/session/start", payload),
  meditationEnd: (payload: { scene: string; duration_minutes: number }) => httpPost("/meditation/session/end", payload),
};
