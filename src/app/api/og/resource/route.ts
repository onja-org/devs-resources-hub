import { ImageResponse } from 'next/og';
import { getDocument } from '@/lib/firestore';

export const runtime = 'edge';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    
    if (!id) {
      return new Response('Missing resource ID', { status: 400 });
    }

    const resource = await getDocument('resources', id);
    
    if (!resource) {
      return new Response('Resource not found', { status: 404 });
    }

    const { title, description, techStack = [], type } = resource as any;
    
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
  } catch (error) {
    console.error('Error generating OG image:', error);
    return new Response('Internal Server Error', { status: 500 });
  }
}