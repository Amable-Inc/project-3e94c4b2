'use client';

import { Coupon } from '@/types/coupon';
import CouponCard from './CouponCard';

interface CouponListProps {
  coupons: Coupon[];
  onRemove: (id: string) => void;
}

export default function CouponList({ coupons, onRemove }: CouponListProps) {
  if (coupons.length === 0) {
    return (
      <div className="coupon-list-empty">
        <div className="empty-state">
          <svg
            className="empty-icon"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z"
            />
          </svg>
          <h3>No tienes cupones aplicados</h3>
          <p>Ingresa un código de cupón arriba para comenzar a ahorrar</p>
        </div>
      </div>
    );
  }

  return (
    <div className="coupon-list">
      <h2 className="coupon-list-title">
        Cupones Aplicados ({coupons.length})
      </h2>
      <div className="coupon-grid">
        {coupons.map((coupon) => (
          <CouponCard key={coupon.id} coupon={coupon} onRemove={onRemove} />
        ))}
      </div>
    </div>
  );
}
