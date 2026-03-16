'use client';

import { Coupon } from '@/types/coupon';
import { isExpiringSoon } from '@/lib/couponValidation';

interface CouponCardProps {
  coupon: Coupon;
  onRemove: (id: string) => void;
}

export default function CouponCard({ coupon, onRemove }: CouponCardProps) {
  const isExpiring = isExpiringSoon(coupon.expirationDate);
  
  const formatDiscount = () => {
    if (coupon.discountType === 'percentage') {
      return `${coupon.discountValue}% OFF`;
    }
    return `$${coupon.discountValue} OFF`;
  };

  const formatExpirationDate = () => {
    if (!coupon.expirationDate) return null;
    
    const date = new Date(coupon.expirationDate);
    return date.toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div className={`coupon-card ${isExpiring ? 'expiring' : ''}`}>
      <div className="coupon-card-header">
        <div className="coupon-code">{coupon.code}</div>
        <div className="coupon-discount">{formatDiscount()}</div>
      </div>
      
      <div className="coupon-card-body">
        <p className="coupon-description">{coupon.description}</p>
        
        {coupon.terms && (
          <p className="coupon-terms">{coupon.terms}</p>
        )}
        
        {coupon.expirationDate && (
          <p className={`coupon-expiration ${isExpiring ? 'warning' : ''}`}>
            {isExpiring && '⚠️ '}
            Expira: {formatExpirationDate()}
          </p>
        )}
      </div>
      
      <div className="coupon-card-footer">
        <button
          onClick={() => onRemove(coupon.id)}
          className="coupon-remove-btn"
        >
          Eliminar
        </button>
      </div>
    </div>
  );
}
