import { NextRequest, NextResponse } from 'next/server';
import { validateCoupon } from '@/lib/couponValidation';
import { CouponValidationResponse } from '@/types/coupon';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { code, appliedCoupons = [] } = body;

    if (!code) {
      return NextResponse.json<CouponValidationResponse>(
        {
          success: false,
          message: 'Código de cupón requerido',
        },
        { status: 400 }
      );
    }

    const result = validateCoupon(code.trim().toUpperCase(), appliedCoupons);

    if (!result.valid) {
      return NextResponse.json<CouponValidationResponse>(
        {
          success: false,
          message: result.message,
        },
        { status: 400 }
      );
    }

    return NextResponse.json<CouponValidationResponse>({
      success: true,
      coupon: result.coupon,
      message: '¡Cupón aplicado exitosamente!',
    });
  } catch (error) {
    console.error('Error validating coupon:', error);
    return NextResponse.json<CouponValidationResponse>(
      {
        success: false,
        message: 'Error al procesar el cupón',
      },
      { status: 500 }
    );
  }
}
