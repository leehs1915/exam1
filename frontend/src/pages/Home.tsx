import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { menuApi } from '../api/menu';
import type { MenuItem } from '../types';
import { MenuCard } from '../components/menu/MenuCard';

function Spinner() {
  return (
    <div className="jr-spinner">
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="10" stroke="#e7e0d8" strokeWidth="4"/>
        <path d="M4 12a8 8 0 018-8" stroke="#b45309" strokeWidth="4" strokeLinecap="round"/>
      </svg>
    </div>
  );
}

export function Home() {
  const [featured, setFeatured] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    menuApi.list().then((items) => setFeatured(items.slice(0, 3))).finally(() => setLoading(false));
  }, []);

  return (
    <div>
      {/* Hero */}
      <section className="jr-hero">
        <div className="jr-hero__bg">🍞</div>
        <div className="jr-hero__inner">
          <h1 className="jr-hero__title">대추빵 가게</h1>
          <p className="jr-hero__sub">
            국산 대추의 달콤함을 담은 정성스러운 빵을 만나보세요.<br />
            방부제 없이, 매일 아침 직접 만드는 건강한 맛.
          </p>
          <div className="jr-hero__cta">
            <Link to="/menu" className="jr-btn-secondary" style={{ color: '#92400e' }}>
              🍞 메뉴 보기
            </Link>
            <Link to="/order" className="jr-btn-ghost" style={{ color: '#fff', borderColor: 'rgba(255,255,255,0.6)' }}>
              📦 택배 주문
            </Link>
          </div>
        </div>
      </section>

      {/* 인기 메뉴 */}
      <section className="jr-section">
        <div className="jr-section__head">
          <h2 className="jr-section__title">인기 메뉴</h2>
          <p className="jr-section__sub">고객들이 가장 많이 찾는 대추빵을 소개합니다.</p>
        </div>
        {loading ? (
          <Spinner />
        ) : (
          <div className="jr-menu-grid">
            {featured.map((item) => <MenuCard key={item.id} item={item} />)}
          </div>
        )}
        <div style={{ textAlign: 'center', marginTop: 32 }}>
          <Link to="/menu" className="jr-btn-ghost">전체 메뉴 보기 →</Link>
        </div>
      </section>

      {/* 가게 소개 */}
      <section className="jr-section jr-section--alt">
        <div className="jr-section__head">
          <h2 className="jr-section__title">대추빵 가게 이야기</h2>
          <p className="jr-section__sub">정직한 재료, 정성스러운 손맛</p>
        </div>
        <div className="jr-about">
          {[
            { icon: '🌿', label: '국산 재료', desc: '국내산 대추와 유기농 밀가루만 사용합니다.' },
            { icon: '🚫', label: '무방부제', desc: '인공 색소·방부제 없이 매일 새로 굽습니다.' },
            { icon: '👐', label: '수제 앙금', desc: '매일 아침 직접 달여 만든 대추 앙금.' },
            { icon: '📦', label: '당일 픽업', desc: '신선함을 위해 당일 제조, 당일 픽업만 운영합니다.' },
          ].map(({ icon, label, desc }) => (
            <div key={label} className="jr-about__item">
              <div className="jr-about__icon">{icon}</div>
              <div className="jr-about__label">{label}</div>
              <div className="jr-about__desc">{desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 찾아오기 CTA */}
      <section className="jr-section jr-section--dark">
        <div className="jr-section__head">
          <h2 className="jr-section__title">방문하세요</h2>
          <p className="jr-section__sub">서울 종로구 인사동에서 기다리고 있습니다.</p>
        </div>
        <div style={{ textAlign: 'center', marginTop: 8 }}>
          <Link to="/location" className="jr-btn-secondary">위치 및 영업시간 →</Link>
        </div>
      </section>
    </div>
  );
}
