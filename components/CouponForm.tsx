'use client';

import { useState, FormEvent } from 'react';
import { Coupon } from '@/types/coupon';

interface CouponFormProps {
  onCouponApplied: (coupon: Coupon) => void;
  appliedCoupons: Coupon[];
}

export default function CouponForm({ onCouponApplied, appliedCoupons }: CouponFormProps) {
  const [code, setCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    
    if (!code.trim()) {
      setMessage({ type: 'error', text: 'Por favor ingresa un código de cupón' });
      return;
    }

    setIsLoading(true);
    setMessage(null);

    try {
      const response = await fetch('/api/coupons', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          code: code.trim().toUpperCase(),
          appliedCoupons,
        }),
      });

      const data = await response.json();

      if (data.success && data.coupon) {
        setMessage({ type: 'success', text: data.message || '¡Cupón aplicado!' });
        onCouponApplied(data.coupon);
        setCode('');
      } else {
        setMessage({ type: 'error', text: data.message || 'Error al aplicar el cupón' });
      }
    } catch (error) {
      console.error('Error submitting coupon:', error);
      setMessage({ type: 'error', text: 'Error de conexión. Intenta de nuevo.' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="coupon-form-container">
      <form onSubmit={handleSubmit} className="coupon-form">
        <div className="form-group">
          <label htmlFor="coupon-code" className="form-label">
            Código de Cupón
          </label>
          <div className="form-input-group">
            <input
              id="coupon-code"
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              placeholder="Ej: WELCOME10"
              className="form-input"
              disabled={isLoading}
              maxLength={20}
            />
            <button
              type="submit"
              disabled={isLoading || !code.trim()}
              className="form-submit-btn"
            >
              {isLoading ? 'Validando...' : 'Aplicar'}
            </button>
          </div>
        </div>

        {message && (
          <div className={`form-message ${message.type}`}>
            {message.type === 'success' ? '✓ ' : '✕ '}
            {message.text}
          </div>
        )}
      </form>

      <div className="coupon-hints">
        <p className="hints-title">Cupones disponibles para probar:</p>
        <div className="hints-codes">
          <code>WELCOME10</code>
          <code>SAVE20</code>
          <code>SUMMER25</code>
        </div>
      </div>
    </div>
  );
}
