import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { planId, currency } = await req.json();

    // Lemon Squeezy Merchant of Record checkout session mock
    return NextResponse.json({
      success: true,
      checkoutUrl: `https://tagswap.lemonsqueezy.com/checkout/buy/${planId}?currency=${currency}`,
      orderId: `ord_${Date.now()}`,
      vatHandled: true,
      timestamp: new Date().toISOString(),
    });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
