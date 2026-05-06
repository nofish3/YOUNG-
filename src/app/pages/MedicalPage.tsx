import { appAssets } from '../assets';
import { MobilePage, Card } from '../components/MobilePage';
import { PageHero } from '../components/designSystem';

export function MedicalPage() {
  return (
    <MobilePage activeTab="home">
      <div style={{ padding: '8px 12px 0' }}>
        <PageHero title="医知小精灵" subtitle="智能健康问答" mascotVariant="newspaper" />

        <Card style={{ borderRadius: '20px', padding: '8px 11px', display: 'grid', gridTemplateColumns: '20px 1fr auto', alignItems: 'center', gap: '8px' }}>
          <span style={{ color: '#7A8188', fontSize: '16px' }}>⌕</span>
          <div style={{ color: '#B2B6BA', fontSize: '12px' }}>输入健康问题，如“睡眠不好怎么办？”</div>
          <button style={{ border: 'none', background: '#EEF8EF', color: '#56AC64', borderRadius: '999px', padding: '6px 12px', fontSize: '12px', fontWeight: 700 }}>搜索</button>
        </Card>

        <Card style={{ marginTop: '10px', borderRadius: '20px', padding: '14px' }}>
          <div style={{ fontSize: '16px', fontWeight: 700, color: '#1F2522' }}>热门问题</div>
          <div style={{ marginTop: '10px', display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {[
              ['失眠怎么办', '#EEF8EF', '#317F56'],
              ['经常头痛', '#FFF5E9', '#CB8B2B'],
              ['肠胃不适', '#EEF4FF', '#6B91E4'],
              ['免疫力低下', '#F0EFFF', '#8A81E3'],
            ].map(([t, bg, c]) => (
              <span key={t as string} style={{ padding: '7px 11px', borderRadius: '999px', background: bg as string, color: c as string, fontSize: '12px' }}>
                {t as string}
              </span>
            ))}
          </div>
        </Card>

        <Card style={{ marginTop: '10px', borderRadius: '20px', padding: '14px' }}>
          <div style={{ fontSize: '16px', fontWeight: 700, color: '#1F2522' }}>小养为你解答</div>
          <div style={{ marginTop: '10px', border: '1px solid rgba(105,114,109,0.12)', borderRadius: '14px', padding: '12px' }}>
            <div style={{ fontSize: '15px', color: '#39A55A', fontWeight: 700 }}>健康分析</div>
            <p style={{ margin: '6px 0 0', fontSize: '12px', color: '#626A68', lineHeight: 1.65 }}>
              经常犯困可能与睡眠不足、作息不规律、营养缺乏或压力过大有关，建议先从生活习惯入手调整。
            </p>
          </div>
        </Card>

        <Card style={{ marginTop: '10px', borderRadius: '20px', padding: '14px' }}>
          <div style={{ fontSize: '16px', fontWeight: 700, color: '#1F2522' }}>相关科普</div>
          <div style={{ marginTop: '10px', display: 'grid', gap: '10px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '70px 1fr 12px', gap: '10px', alignItems: 'center' }}>
              <img src={appAssets.iconMoon} alt="春困" style={{ width: '70px', height: '44px', objectFit: 'contain', borderRadius: '10px', background: '#F5F7F6' }} />
              <div><div style={{ fontSize: '13px', fontWeight: 600 }}>为什么春困更容易发生？</div><div style={{ fontSize: '11px', color: '#69726D' }}>了解春季困倦的科学原因与改善方法</div></div>
              <span style={{ color: '#A0A7AE' }}>›</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '70px 1fr 12px', gap: '10px', alignItems: 'center' }}>
              <img src={appAssets.iconPlantCup} alt="提神" style={{ width: '70px', height: '44px', objectFit: 'contain', borderRadius: '10px', background: '#F5F7F6' }} />
              <div><div style={{ fontSize: '13px', fontWeight: 600 }}>提神醒脑的5个小习惯</div><div style={{ fontSize: '11px', color: '#69726D' }}>日常简单易行，帮你告别疲惫</div></div>
              <span style={{ color: '#A0A7AE' }}>›</span>
            </div>
          </div>
        </Card>
      </div>
    </MobilePage>
  );
}
