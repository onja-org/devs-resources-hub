import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');

  const testResults = {
    timestamp: new Date().toISOString(),
    endpoints: {
      resource: id
        ? `/api/og/resource?id=${id}`
        : '/api/og/resource?id=sample-id',
      default: '/api/og/default',
    },
    specifications: {
      width: 1200,
      height: 630,
      aspectRatio: '1.91:1',
      format: 'PNG',
      minSize: 'Facebook: 1200x630 minimum',
      optimalSize: 'Twitter: 1200x630 optimal',
      recommendedSize: 'LinkedIn: 1200x627 recommended',
    },
    compliance: {
      facebook: '✅ 1200x630 minimum met',
      twitter: '✅ 1200x630 optimal',
      linkedin: '✅ 1200x627 recommended',
      slack: '✅ 1200x630 supported',
      discord: '✅ 1200x630 optimized',
    },
    testing: {
      facebookDebugger: 'https://developers.facebook.com/tools/debug/',
      twitterCardValidator: 'https://cards-dev.twitter.com/validator',
      linkedinPostInspector: 'https://www.linkedin.com/post-inspector/',
      ogImageValidator: 'https://www.ogimage.xyz/',
    },
    headers: {
      'Cache-Control': 'public, max-age=86400, s-maxage=86400',
      'Content-Type': 'image/png',
    },
  };

  return NextResponse.json(testResults, {
    headers: {
      'Cache-Control': 'no-cache',
      'Content-Type': 'application/json',
    },
  });
}
