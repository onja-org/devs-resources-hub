import { ImageResponse } from 'next/og';

export const runtime = 'edge';

export async function GET() {
    const response = new ImageResponse(
      (
        // ... existing JSX
      ),
      {
        width: 1200,
        height: 630,
        emoji: 'twemoji',
      }
    );

    // Add proper headers for social media caching
    response.headers.set('Cache-Control', 'public, max-age=86400, s-maxage=86400');
    response.headers.set('Content-Type', 'image/png');
    
    return response;
}