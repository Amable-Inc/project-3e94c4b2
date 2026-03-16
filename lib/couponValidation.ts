import { Coupon } from '@/types/coupon';

// Mock database of available coupons
const AVAILABLE_COUPONS: Coupon[] = [
  {
    id: '1',
    code: 'WELCOME10',
    description: 'Bienvenida - 10% de descuento',
    discountType: 'percentage',
    discountValue: 10,
    expirationDate: '2025-12-31',
    terms: 'Válido para nuevos usuarios',
    isActive: true,
  },
  {
    id: '2',
    code: 'SAVE20',
    description: 'Ahorra $20 en tu compra',
    discountType: 'fixed',
    discountValue: 20,
    expirationDate: '2025-06-30',
    terms: 'Compra mínima de $100',
    isActive: true,
  },
  {
    id: '3',
    code: 'SUMMER25',
    description: 'Verano - 25% de descuento',
    discountType: 'percentage',
    discountValue: 25,
    expirationDate: '2025-09-01',
    terms: 'Válido en toda la tienda',
    isActive: true,
  },
];

export function validateCouponFormat(code: string): { valid: boolean; message?: string } {
  if (!code || code.trim().length === 0) {
    return { valid: false, message: 'El código de cupón no puede estar vacío' };
  }

  if (code.length < 3) {
    return { valid: false, message: 'El código debe tener al menos 3 caracteres' };
  }

  if (code.length > 20) {
    return { valid: false, message: 'El código no puede exceder 20 caracteres' };
  }

  if (!/^[A-Z0-9]+$/.test(code)) {
    return { valid: false, message: 'El código solo puede contener letras mayúsculas y números' };
  }

  return { valid: true };
}

export function isCouponExpired(expirationDate?: string): boolean {
  if (!expirationDate) return false;
  
  const expDate = new Date(expirationDate);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  return expDate < today;
}

export function isExpiringSoon(expirationDate?: string, daysThreshold = 7): boolean {
  if (!expirationDate) return false;
  
  const expDate = new Date(expirationDate);
  const today = new Date();
  const diffTime = expDate.getTime() - today.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  return diffDays > 0 && diffDays <= daysThreshold;
}

export function findCouponByCode(code: string): Coupon | undefined {
  return AVAILABLE_COUPONS.find(
    coupon => coupon.code.toLowerCase() === code.toLowerCase() && coupon.isActive
  );
}

export function validateCoupon(code: string, appliedCoupons: Coupon[] = []): {
  valid: boolean;
  coupon?: Coupon;
  message?: string;
} {
  // Validate format
  const formatValidation = validateCouponFormat(code);
  if (!formatValidation.valid) {
    return { valid: false, message: formatValidation.message };
  }

  // Find coupon
  const coupon = findCouponByCode(code);
  if (!coupon) {
    return { valid: false, message: 'Código de cupón no válido' };
  }

  // Check if already applied
  const alreadyApplied = appliedCoupons.some(
    c => c.code.toLowerCase() === code.toLowerCase()
  );
  if (alreadyApplied) {
    return { valid: false, message: 'Este cupón ya ha sido aplicado' };
  }

  // Check expiration
  if (isCouponExpired(coupon.expirationDate)) {
    return { valid: false, message: 'Este cupón ha expirado' };
  }

  return { valid: true, coupon };
}
