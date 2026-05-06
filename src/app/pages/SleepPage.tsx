import { MobilePage, Card } from '../components/MobilePage';
import { PageHero } from '../components/designSystem';

export function SleepPage() {
  return (
    <MobilePage activeTab="home">
      <div style={{ padding: '8px 8px 0' }}>
        <PageHero title="安眠小侦探" subtitle="睡眠评估与建议" mascotVariant="sleep" />

        <Card style={{ borderRadius: '20px', padding: '13px' }}>
          <div style={{ fontSize: '16px', fontWeight: 700, color: '#1F2522' }}>睡眠记录表</div>
          <p style={{ margin: '6px 0 10px', color: '#6A7270', fontSize: '11px' }}>填写昨晚的睡眠情况，获取专属睡眠评估与建议</p>

          <div style={{ display: 'grid', gap: '8px' }}>
            {[
              ['日期', '2026-05-05'],
              ['昨晚入睡时间', '23:30'],
              ['今日醒来时间', '07:00'],
              ['夜间醒来次数', '1次'],
            ].map(([k, v]) => (
              <div key={k as string} style={{ display: 'grid', gridTemplateColumns: '108px 1fr 10px', alignItems: 'center', gap: '8px', minHeight: '32px' }}>
                <span style={{ fontSize: '12px', color: '#2E3532' }}>{k as string}</span>
                <span style={{ fontSize: '12px', color: '#737B78', background: '#F7F9F8', borderRadius: '10px', height: '32px', lineHeight: '32px', padding: '0 10px' }}>{v as string}</span>
                <span style={{ color: '#AAB1B6' }}>›</span>
              </div>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '108px 1fr', gap: '8px', alignItems: 'center', marginTop: '8px' }}>
            <span style={{ fontSize: '12px', color: '#2E3532' }}>是否做梦</span>
            <div style={{ display: 'flex', gap: '6px' }}>
              {['没有', '偶尔', '经常'].map((t, i) => (
                <button key={t} style={{ border: i === 1 ? '1px solid #63B56B' : '1px solid #D7DEDB', background: '#fff', borderRadius: '999px', height: '28px', padding: '0 12px', fontSize: '12px', color: i === 1 ? '#3F9A52' : '#69726D' }}>{t}</button>
              ))}
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '108px 1fr', gap: '8px', alignItems: 'center', marginTop: '8px' }}>
            <span style={{ fontSize: '12px', color: '#2E3532' }}>精神状态</span>
            <div style={{ display: 'flex', gap: '6px' }}>
              {['疲惫', '一般', '良好'].map((t, i) => (
                <button key={t} style={{ border: i === 1 ? '1px solid #63B56B' : '1px solid #D7DEDB', background: '#fff', borderRadius: '999px', height: '28px', padding: '0 12px', fontSize: '12px', color: i === 1 ? '#3F9A52' : '#69726D' }}>{t}</button>
              ))}
            </div>
          </div>

          <button style={{ marginTop: '10px', width: '100%', height: '46px', borderRadius: '999px', border: 'none', background: 'linear-gradient(120deg,#66B96C,#4EA85E)', color: '#fff', fontSize: '15px', fontWeight: 700 }}>
            生成睡眠报告
          </button>
        </Card>

        <Card style={{ marginTop: '10px', borderRadius: '20px', padding: '12px' }}>
          <div style={{ fontSize: '16px', fontWeight: 700, color: '#1F2522' }}>今日睡眠报告</div>
          <div style={{ marginTop: '10px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
            <div style={{ background: '#EFF6FF', borderRadius: '12px', padding: '10px' }}>
              <div style={{ fontSize: '11px', color: '#6F7A86' }}>睡眠时长</div>
              <div style={{ marginTop: '2px', fontSize: '20px', color: '#4F87D5', fontWeight: 700 }}>7.5小时</div>
            </div>
            <div style={{ background: '#FFF7E8', borderRadius: '12px', padding: '10px' }}>
              <div style={{ fontSize: '11px', color: '#7A6D53' }}>睡眠评分</div>
              <div style={{ marginTop: '2px', fontSize: '20px', color: '#D2A436', fontWeight: 700 }}>78分</div>
            </div>
          </div>
        </Card>
      </div>
    </MobilePage>
  );
}

