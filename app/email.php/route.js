import { NextResponse } from 'next/server';

export const runtime = 'nodejs';

export async function GET(request) {
  return NextResponse.redirect(new URL('/', request.url));
}

export async function POST(request) {
  try {
    const formData = await request.formData();
    const upstream = await fetch('https://creativesolutionss.com/email.php', {
      method: 'POST',
      body: formData
    });

    const contentType = upstream.headers.get('content-type') || 'text/html; charset=utf-8';
    const body = await upstream.text();

    return new Response(body, {
      status: upstream.status,
      headers: {
        'content-type': contentType
      }
    });
  } catch (error) {
    console.error('Email form proxy failed:', error);
    return new Response('Form submission failed. Please try again or contact Creative Solutionss directly.', {
      status: 500,
      headers: {
        'content-type': 'text/plain; charset=utf-8'
      }
    });
  }
}
