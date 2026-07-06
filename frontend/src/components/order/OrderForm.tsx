import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useCartStore } from '../../store/cart';
import { orderApi, cartToOrderItems } from '../../api/order';

export interface OrderFormValues {
  customer_name: string;
  customer_phone: string;
  recipient_name: string;
  zip_code: string;
  address: string;
  address_detail: string;
  note: string;
}

export function OrderForm() {
  const { items, total, clear } = useCartStore();
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const { register, handleSubmit, formState: { errors } } = useForm<OrderFormValues>();

  const onSubmit = async (values: OrderFormValues) => {
    if (items.length === 0) return;
    setSubmitting(true);
    setError('');
    try {
      const result = await orderApi.create({
        ...values,
        items: cartToOrderItems(items),
      });
      clear();
      navigate(`/order/${result.order_number}`);
    } catch (e) {
      setError(e instanceof Error ? e.message : '주문에 실패했습니다.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>

      {/* 주문자 정보 */}
      <div style={{ marginBottom: 20 }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: '#b45309', marginBottom: 12, paddingBottom: 8, borderBottom: '1px solid #f0ebe4' }}>
          주문자 정보
        </div>
        <label className="jr-label">이름 *</label>
        <input
          {...register('customer_name', { required: '이름을 입력해주세요.' })}
          className="jr-input"
          placeholder="홍길동"
        />
        {errors.customer_name && <p style={{ color: '#b91c1c', fontSize: 13, marginTop: -12, marginBottom: 12 }}>{errors.customer_name.message}</p>}

        <label className="jr-label">연락처 *</label>
        <input
          {...register('customer_phone', {
            required: '연락처를 입력해주세요.',
            pattern: { value: /^01[0-9]-?\d{3,4}-?\d{4}$/, message: '올바른 전화번호 형식이 아닙니다.' },
          })}
          className="jr-input"
          placeholder="010-1234-5678"
        />
        {errors.customer_phone && <p style={{ color: '#b91c1c', fontSize: 13, marginTop: -12, marginBottom: 12 }}>{errors.customer_phone.message}</p>}
      </div>

      {/* 배송지 정보 */}
      <div>
        <div style={{ fontSize: 13, fontWeight: 700, color: '#b45309', marginBottom: 12, paddingBottom: 8, borderBottom: '1px solid #f0ebe4' }}>
          배송지 정보
        </div>

        <label className="jr-label">수령인 *</label>
        <input
          {...register('recipient_name', { required: '수령인 이름을 입력해주세요.' })}
          className="jr-input"
          placeholder="받으실 분 성함"
        />
        {errors.recipient_name && <p style={{ color: '#b91c1c', fontSize: 13, marginTop: -12, marginBottom: 12 }}>{errors.recipient_name.message}</p>}

        <label className="jr-label">우편번호 *</label>
        <input
          {...register('zip_code', {
            required: '우편번호를 입력해주세요.',
            pattern: { value: /^\d{5}$/, message: '우편번호는 5자리 숫자입니다.' },
          })}
          className="jr-input"
          placeholder="12345"
          maxLength={5}
          style={{ width: 140 }}
        />
        {errors.zip_code && <p style={{ color: '#b91c1c', fontSize: 13, marginTop: -12, marginBottom: 12 }}>{errors.zip_code.message}</p>}

        <label className="jr-label">기본 주소 *</label>
        <input
          {...register('address', { required: '기본 주소를 입력해주세요.' })}
          className="jr-input"
          placeholder="서울특별시 종로구 인사동길 00"
        />
        {errors.address && <p style={{ color: '#b91c1c', fontSize: 13, marginTop: -12, marginBottom: 12 }}>{errors.address.message}</p>}

        <label className="jr-label">상세 주소</label>
        <input
          {...register('address_detail')}
          className="jr-input"
          placeholder="동·호수, 건물명 등"
        />

        <label className="jr-label">배송 메모</label>
        <textarea
          {...register('note')}
          className="jr-textarea"
          rows={2}
          placeholder="부재 시 경비실 맡김, 문 앞 놓아두기 등"
        />
      </div>

      <div style={{ borderTop: '1px solid #f0ebe4', paddingTop: 20, marginTop: 16 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <span style={{ fontWeight: 700 }}>총 결제 금액</span>
          <span style={{ fontSize: 20, fontWeight: 800, color: '#92400e' }}>{total().toLocaleString()}원</span>
        </div>
        <div style={{ background: '#fef3c7', borderRadius: 10, padding: '10px 14px', marginBottom: 14, fontSize: 13, color: '#92400e' }}>
          📦 결제 후 1~2일 내 발송됩니다. 냉동 보냉 포장 발송.
        </div>
        {error && <p style={{ color: '#b91c1c', fontSize: 13, marginBottom: 12 }}>{error}</p>}
        <button
          type="submit"
          className="jr-btn-primary"
          style={{ width: '100%', justifyContent: 'center', height: 48, fontSize: 16 }}
          disabled={submitting || items.length === 0}
        >
          {submitting ? '처리 중...' : '📦 택배 주문하기'}
        </button>
      </div>
    </form>
  );
}
