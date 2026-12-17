import { NextResponse } from 'next/server';
import { checkoutError, demoPlan, invalidPlan, plans, signIn } from '@/lib/demo-checkout';
import { getUserById, updateUser } from '@/lib/db';

import { cookies } from 'next/headers';
import jwt from 'jsonwebtoken';

async function session(cookieName: string) {
  const token = (await cookies()).get(cookieName)?.value;
  const secret = process.env.JWT_SECRET;
  if (!token || !secret) return null;
  try {
    const claims = jwt.verify(token, secret, { algorithms: ['HS256'] });
    return typeof claims === 'string' ? null : claims;
  } catch {
    return null;
  }
}


export async function POST(request: Request) {
  try {
    const plan = await demoPlan(request);
    if (!plan) return invalidPlan();
    const claims = await session('token');
    if (!claims || claims.role === 'admin' || typeof claims.userId !== 'string') return signIn();
    const user = await getUserById(claims.userId);
    if (!user || user.role === 'admin' || user.subscription?.status === 'seized') return signIn();
    const updated = await updateUser(user.id, {
      demoCheckout: true,
      subscription: { package: plan, status: 'active', updatedAt: new Date().toISOString() },
    });
    const { password: _, ...safe } = updated;
    return NextResponse.json({ demo: true, plan: plans[plan], user: safe });
  } catch {
    return checkoutError();
  }
}
