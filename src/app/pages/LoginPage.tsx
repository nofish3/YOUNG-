import { useState } from 'react';
import { useNavigate } from 'react-router';
import { appAssets } from '../assets';
import { MobilePage } from '../components/MobilePage';
import { SectionCard } from '../components/designSystem';

export function LoginPage() {
  const [agreed, setAgreed] = useState(false);
  const navigate = useNavigate();

  return (
    <MobilePage withTabBar={false}>
      <div style={{ padding: '12px 16px 24px' }}>
        <div style={{ paddingTop: '34px' }}>
          <div style={{ fontSize: '44px', color: '#065B47', fontWeight: 800, letterSpacing: '-0.02em' }}>YOUNG生派</div>
          <div style={{ marginTop: '6px', fontSize: '13px', color: '#5A6661' }}>年轻人个性化智能养生指导平台</div>
        </div>

        <div style={{ display: 'grid', justifyItems: 'center', marginTop: '16px' }}>
          <img src={appAssets.mascotNewspaper} alt="小养" style={{ width: '220px', height: '220px', objectFit: 'contain' }} />
        </div>

        <SectionCard style={{ marginTop: '8px', textAlign: 'center', padding: '16px 14px' }}>
          <div style={{ fontSize: '22px', fontWeight: 700, color: '#202424' }}>
            欢迎来到 <span style={{ color: '#2D8D54' }}>YOUNG生派</span>
          </div>
          <div style={{ marginTop: '6px', color: '#6B7470', fontSize: '12px' }}>小养陪你一起，科学养生，轻松生活</div>
          <div style={{ marginTop: '12px', display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '6px' }}>
            {[['饮食', appAssets.iconPlantCup], ['睡眠', appAssets.iconMoon], ['运动', appAssets.iconSneaker], ['生活', appAssets.iconSproutCup]].map(([name, src]) => (
              <div key={name as string}>
                <img src={src as string} alt={name as string} style={{ width: '50px', height: '50px', margin: '0 auto', objectFit: 'contain' }} />
                <div style={{ fontSize: '12px', color: '#606966', marginTop: '2px' }}>{name}</div>
              </div>
            ))}
          </div>
        </SectionCard>

        <button
          onClick={() => navigate('/home')}
          style={{ marginTop: '14px', width: '100%', height: '50px', border: 'none', borderRadius: '999px', background: 'linear-gradient(120deg, #66B96C, #4EA85E)', color: '#fff', fontSize: '16px', fontWeight: 700, cursor: 'pointer' }}
        >
          微信一键登录
        </button>
        <button
          onClick={() => navigate('/home')}
          style={{ marginTop: '10px', width: '100%', height: '50px', border: '2px solid #61B26A', borderRadius: '999px', background: 'transparent', color: '#4EA85E', fontSize: '16px', fontWeight: 700, cursor: 'pointer' }}
        >
          先看看体验版
        </button>

        <label style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '12px', justifyContent: 'center', color: '#7A827E', fontSize: '12px' }}>
          <input type="checkbox" checked={agreed} onChange={() => setAgreed((v) => !v)} />
          我已阅读并同意《用户协议》和《隐私政策》
        </label>
      </div>
    </MobilePage>
  );
}

