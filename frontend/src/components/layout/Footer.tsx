import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="jr-footer">
      <div className="jr-footer__inner">
        <div>
          <div className="jr-footer__brand">🍞 대추빵 가게</div>
          <p className="jr-footer__desc">
            정직한 재료로 만드는<br />
            건강하고 맛있는 대추빵
          </p>
        </div>
        <div>
          <div className="jr-footer__head">영업 안내</div>
          <ul className="jr-footer__list">
            <li>화~금 10:00 – 18:00</li>
            <li>토~일 10:00 – 17:00</li>
            <li>월요일 정기 휴무</li>
            <li>📞 010-1234-5678</li>
          </ul>
        </div>
        <div>
          <div className="jr-footer__head">바로가기</div>
          <ul className="jr-footer__list">
            <li><Link to="/menu">메뉴 보기</Link></li>
            <li><Link to="/gallery">갤러리</Link></li>
            <li><Link to="/order">온라인 주문</Link></li>
            <li><Link to="/location">찾아오기</Link></li>
          </ul>
        </div>
      </div>
      <div className="jr-footer__copy">
        © 2026 대추빵 가게. All rights reserved.
      </div>
    </footer>
  );
}
