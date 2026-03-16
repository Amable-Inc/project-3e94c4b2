export type DiscountType = 'percentage' | 'fixed';

export interface Coupon {
  id: string;
  code: string;
  description: string;
  discountType: DiscountType;
  discountValue: number;
  expirationDate?: string;
  terms?: string;
  isActive: boolean;
  appliedAt?: string;
}

export interface CouponValidationRequest {
  code: string;
}

export interface CouponValidationResponse {
  success: boolean;
  coupon?: Coupon;
  message?: string;
}
