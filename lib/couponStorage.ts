import { Coupon } from '@/types/coupon';
import { isCouponExpired } from './couponValidation';

const STORAGE_KEY = 'applied_coupons';

export function saveCoupons(coupons: Coupon[]): void {
  if (typeof window === 'undefined') return;
  
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(coupons));
  } catch (error) {
    console.error('Error saving coupons to localStorage:', error);
  }
}

export function getCoupons(): Coupon[] {
  if (typeof window === 'undefined') return [];
  
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];
    
    const coupons: Coupon[] = JSON.parse(stored);
    
    // Filter out expired coupons
    const validCoupons = coupons.filter(coupon => !isCouponExpired(coupon.expirationDate));
    
    // Update storage if expired coupons were removed
    if (validCoupons.length !== coupons.length) {
      saveCoupons(validCoupons);
    }
    
    return validCoupons;
  } catch (error) {
    console.error('Error reading coupons from localStorage:', error);
    return [];
  }
}

export function addCoupon(coupon: Coupon): void {
  const coupons = getCoupons();
  const updatedCoupon = {
    ...coupon,
    appliedAt: new Date().toISOString(),
  };
  saveCoupons([...coupons, updatedCoupon]);
}

export function removeCoupon(couponId: string): void {
  const coupons = getCoupons();
  const filtered = coupons.filter(c => c.id !== couponId);
  saveCoupons(filtered);
}

export function clearAllCoupons(): void {
  if (typeof window === 'undefined') return;
  
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Error clearing coupons from localStorage:', error);
  }
}
