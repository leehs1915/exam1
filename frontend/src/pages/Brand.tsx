import { Link } from 'react-router-dom';

export function BrandPage() {
  return (
    <div>
      {/* 히어로 */}
      <div className="jr-hero">
        <div className="jr-hero__bg">🍞</div>
        <div className="jr-hero__inner">
          <h1 className="jr-hero__title">대추빵 가게 이야기</h1>
          <p className="jr-hero__sub">
            국산 대추 본연의 맛을 살린 정직한 빵.<br />
            할머니의 레시피에서 시작된 작은 가게입니다.
          </p>
        </div>
      </div>

      {/* 브랜드 스토리 */}
      <section className="jr-section jr-section--alt">
        <div className="jr-section__head">
          <h2 className="jr-section__title">우리의 이야기</h2>
          <p className="jr-section__sub">정성과 신뢰로 만든 대추빵 한 조각</p>
        </div>
        <div style={{ maxWidth: 720, margin: '0 auto', fontSize: 15.5, lineHeight: 1.9, color: '#4a3f35' }}>
          <p>
            대추빵 가게는 2018년, 경북 청도 대추 농가의 딸이 서울에서 문을 연 작은 베이커리입니다.
            어릴 적 할머니가 쪄주시던 대추떡의 기억을 현대적인 빵으로 재해석하고 싶었습니다.
          </p>
          <p style={{ marginTop: 18 }}>
            매년 가을 직접 산지를 방문해 선별한 국산 대추만을 사용하고,
            인공 첨가물 없이 천연 발효종으로 반죽합니다.
            조금 느리더라도, 재료 본연의 맛을 지키는 것이 저희의 약속입니다.
          </p>
          <p style={{ marginTop: 18 }}>
            한 개를 팔더라도 정직하게. 그 마음 하나로 지금까지 왔습니다.
          </p>
        </div>
      </section>

      {/* 핵심 가치 */}
      <section className="jr-section">
        <div className="jr-section__head">
          <h2 className="jr-section__title">저희가 지키는 것</h2>
          <p className="jr-section__sub">대추빵 가게의 세 가지 약속</p>
        </div>
        <div className="jr-about">
          <div className="jr-about__item">
            <div className="jr-about__icon">🌿</div>
            <div className="jr-about__label">100% 국산 재료</div>
            <div className="jr-about__desc">
              경북 청도와 충남 보령 농가에서 직접 계약한 대추만 사용합니다. 산지 직송으로 신선함을 유지합니다.
            </div>
          </div>
          <div className="jr-about__item">
            <div className="jr-about__icon">🚫</div>
            <div className="jr-about__label">무첨가 원칙</div>
            <div className="jr-about__desc">
              인공 색소, 방부제, 합성 향료를 사용하지 않습니다. 짧은 유통기한이 저희의 신선도 증명입니다.
            </div>
          </div>
          <div className="jr-about__item">
            <div className="jr-about__icon">🤝</div>
            <div className="jr-about__label">농가와 상생</div>
            <div className="jr-about__desc">
              판매 수익의 일부는 계약 농가 후계 육성에 쓰입니다. 좋은 재료가 있어야 좋은 빵을 만들 수 있습니다.
            </div>
          </div>
        </div>
      </section>

      {/* 수상 및 인증 */}
      <section className="jr-section jr-section--alt">
        <div className="jr-section__head">
          <h2 className="jr-section__title">주요 연혁</h2>
        </div>
        <div style={{ maxWidth: 600, margin: '0 auto' }}>
          {[
            { year: '2018', text: '서울 마포구 1호점 오픈' },
            { year: '2020', text: '농림부 우수 로컬푸드 활용 기업 선정' },
            { year: '2021', text: '온라인 주문 서비스 시작' },
            { year: '2023', text: '2호점(성수) 오픈, 선물세트 출시' },
            { year: '2024', text: '누적 판매 50만 개 달성' },
          ].map(({ year, text }) => (
            <div
              key={year}
              style={{
                display: 'flex',
                gap: 24,
                padding: '16px 0',
                borderBottom: '1px solid #f0ebe4',
                alignItems: 'center',
              }}
            >
              <span style={{ fontWeight: 800, color: '#b45309', fontSize: 15, flex: '0 0 48px' }}>{year}</span>
              <span style={{ fontSize: 15, color: '#3d444e' }}>{text}</span>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="jr-section jr-section--dark">
        <div className="jr-section__head">
          <h2 className="jr-section__title" style={{ color: '#fff' }}>지금 바로 맛보세요</h2>
          <p className="jr-section__sub">매일 아침 구워내는 신선한 대추빵</p>
        </div>
        <div className="jr-hero__cta">
          <Link to="/menu" className="jr-btn-primary" style={{ background: '#fff', color: '#92400e' }}>
            메뉴 보기
          </Link>
          <Link to="/order" className="jr-btn-ghost" style={{ borderColor: '#fff', color: '#fff' }}>
            주문하기
          </Link>
        </div>
      </section>
    </div>
  );
}
