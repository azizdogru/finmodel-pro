import { createPolarCheckoutSession, POLAR_PRODUCTS } from '@/lib/polar';
import { NextResponse } from 'next/server';
import { SECTOR_MAP } from '@/data/sectors';
import { createDownloadToken } from '@/lib/downloadAuth';

export const dynamic = 'force-dynamic';


function getValidEmail(email?: string): string | null {
  if (!email || typeof email !== 'string') return null;
  const trimmed = email.trim();
  const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;
  return emailRegex.test(trimmed) ? trimmed : null;
}

function getValidName(name?: string): string | null {
  if (!name || typeof name !== 'string') return null;
  const clean = name.trim().replace(/[<>"']/g, '').slice(0, 100);
  return clean.length >= 1 ? clean : null;
}

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}));
    const { sectorSlug, plan = 'single', email } = body;

    const sector = sectorSlug ? SECTOR_MAP[sectorSlug] : null;
    const isBundle = plan === 'bundle';

    const priceCents = isBundle ? 4900 : 2900;
    const productName = isBundle
      ? 'All-Access 48 Industry Financial Models & Master Bundle (Excel & Google Sheets)'
      : sector
      ? `${sector.name} 3-Year Financial Model Template (Excel & Sheets)`
      : '3-Year Financial Model Spreadsheet Template (Excel & Sheets)';

    const productDescription = isBundle
      ? 'Lifetime unlocked access to all 48 commercial industry models, 3-year P&L, Cash Flow, CapEx schedules, and Investor Pitch Deck slides.'
      : sector
      ? `Bank & SBA 7(a) approved 3-year ${sector.name} Pro Forma P&L, CapEx schedule, and Google Sheets copy link.`
      : 'Bank & investor-ready 3-year dynamic financial model and cash flow projection.';

    const baseUrl =
      process.env.NEXT_PUBLIC_BASE_URL ||
      (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : 'https://finmodel-pro.vercel.app');

    const downloadToken = createDownloadToken('finmodel_download');
    const redirectUrl = `${baseUrl}/success?plan=${plan}${sectorSlug ? `&sector=${sectorSlug}` : ''}&token=${encodeURIComponent(downloadToken)}`;

    const tierCfg = POLAR_PRODUCTS.BY_CENTS[priceCents] || POLAR_PRODUCTS.BY_CENTS[2900];
    const sep = redirectUrl.includes('?') ? '&' : '?';
    const polarRes = await createPolarCheckoutSession({
      productId: tierCfg.id,
      fallbackCheckoutUrl: tierCfg.url,
      successUrl: `${redirectUrl}${sep}checkout_id={CHECKOUT_ID}`,
      returnUrl: baseUrl,
      site: 'finmodel-pro',
      tier: plan,
      docTitle: productName,
      customerEmail: typeof email === 'string' ? email : null,
      extraMetadata: {
        plan: String(plan),
        ...(sectorSlug ? { sector: String(sectorSlug) } : {}),
      },
    });
    return NextResponse.json({ url: polarRes.url, checkoutUrl: polarRes.url });
  } catch (error) {
    console.error('Checkout route error:', error);
    return NextResponse.json(
      { error: 'Failed to initiate checkout session' },
      { status: 500 }
    );
  }
}
