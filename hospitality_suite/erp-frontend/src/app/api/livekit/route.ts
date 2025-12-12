import { AccessToken } from 'livekit-server-sdk';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
  const room = req.nextUrl.searchParams.get('room') || 'room-' + Math.random().toString(36).substring(7);
  const username = req.nextUrl.searchParams.get('username') || 'user-' + Math.random().toString(36).substring(7);

  const apiKey = process.env.LIVEKIT_API_KEY || 'devkey';
  const apiSecret = process.env.LIVEKIT_API_SECRET || 'secret';
  const wsUrl = process.env.NEXT_PUBLIC_LIVEKIT_URL || 'ws://localhost:7880';

  if (!apiKey || !apiSecret) {
    // Should not happen with defaults, but good for type safety
    return NextResponse.json(
      { error: 'Server misconfigured: Missing LiveKit API Keys' },
      { status: 500 }
    );
  }

  const at = new AccessToken(apiKey, apiSecret, {
    identity: username,
  });

  at.addGrant({ roomJoin: true, room: room, canPublish: true, canSubscribe: true });

  const token = await at.toJwt();

  return NextResponse.json({
    token,
    serverUrl: wsUrl,
    room
  });
}

