export function LocationPage() {
  const hours = [
    { day: '월요일', time: '정기 휴무', closed: true },
    { day: '화~금', time: '10:00 – 18:00', closed: false },
    { day: '토~일', time: '10:00 – 17:00', closed: false },
    { day: '공휴일', time: '별도 공지', closed: false },
  ];

  return (
    <div className="jr-layout--full">
      <div style={{ marginBottom: 24 }}>
        <h1 className="jr-feed-title">찾아오기</h1>
        <p className="jr-feed-sub">대추빵 가게를 방문해주세요.</p>
      </div>

      <div className="jr-location-grid">
        <div>
          <div className="jr-map-placeholder">
            <div style={{ fontSize: 36 }}>🗺️</div>
            <div style={{ fontWeight: 600 }}>지도 영역</div>
            <div style={{ fontSize: 13 }}>카카오맵 또는 Google Maps를 임베드하세요</div>
          </div>
          <p style={{ marginTop: 12, fontSize: 14, color: '#3d444e', display: 'flex', gap: 6 }}>
            <span>📍</span>
            <span>서울특별시 종로구 인사동길 00 대추빵 가게</span>
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div className="jr-panel">
            <h2 className="jr-panel__title">영업시간</h2>
            <table className="jr-hours-table">
              <tbody>
                {hours.map(({ day, time, closed }) => (
                  <tr key={day}>
                    <td>{day}</td>
                    <td style={closed ? { color: '#b91c1c' } : {}}>{time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="jr-panel">
            <h2 className="jr-panel__title">연락처 및 교통</h2>
            <ul className="jr-contact-list">
              <li>📞 <a href="tel:01012345678">010-1234-5678</a></li>
              <li>📧 <a href="mailto:hello@daechubread.com">hello@daechubread.com</a></li>
              <li>🚌 버스: 00번 인사동 정류장 하차 후 도보 3분</li>
              <li>🚇 지하철: 3호선 안국역 1번 출구 도보 5분</li>
              <li>🅿️ 주차: 인근 공영주차장 이용 (도보 5분)</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
