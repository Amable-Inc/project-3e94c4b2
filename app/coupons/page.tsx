'use client';

import { useState, useEffect } from 'react';
import { Coupon } from '@/types/coupon';
import CouponForm from '@/components/CouponForm';
import CouponList from '@/components/CouponList';
import { getCoupons, addCoupon, removeCoupon } from '@/lib/couponStorage';

export default function CouponsPage() {
  const [appliedCoupons, setAppliedCoupons] = useState<Coupon[]>([]);

  useEffect(() => {
    setAppliedCoupons(getCoupons());
  }, []);

  const handleCouponApplied = (coupon: Coupon) => {
    addCoupon(coupon);
    setAppliedCoupons(getCoupons());
  };

  const handleRemoveCoupon = (id: string) => {
    removeCoupon(id);
    setAppliedCoupons(getCoupons());
  };

  const totalDiscount = appliedCoupons.reduce((sum, coupon) => {
    if (coupon.discountType === 'fixed') {
      return sum + coupon.discountValue;
    }
    // For percentage, we'd need to know the total price
    return sum;
  }, 0);

  return (
    <div className="coupons-page">
      <div className="coupons-container">
        <header className="coupons-header">
          <h1 className="coupons-title">Cupones de Descuento</h1>
          <p className="coupons-subtitle">
            Ingresa tus códigos de cupón para recibir descuentos especiales
          </p>
        </header>

        <div className="coupons-content">
          <section className="coupons-section">
            <CouponForm
              onCouponApplied={handleCouponApplied}
              appliedCoupons={appliedCoupons}
            />
          </section>

          {totalDiscount > 0 && (
            <div className="total-savings">
              <span>Total ahorrado:</span>
              <span className="savings-amount">${totalDiscount}</span>
            </div>
          )}

          <section className="coupons-section">
            <CouponList
              coupons={appliedCoupons}
              onRemove={handleRemoveCoupon}
            />
          </section>
        </div>

        <footer className="coupons-footer">
          <div className="info-cards">
            <div className="info-card">
              <h3>💰 Ahorra más</h3>
              <p>Combina múltiples cupones para maximizar tus descuentos</p>
            </div>
            <div className="info-card">
              <h3>⏰ No esperes</h3>
              <p>Algunos cupones tienen fecha de expiración limitada</p>
            </div>
            <div className="info-card">
              <h3>🎉 Nuevos cupones</h3>
              <p>Revisa regularmente para encontrar nuevas ofertas</p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
