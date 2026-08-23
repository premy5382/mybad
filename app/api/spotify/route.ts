import { NextResponse } from "next/server";

const client_id = process.env.SPOTIFY_CLIENT_ID;
const client_secret = process.env.SPOTIFY_CLIENT_SECRET;

const TOKEN_ENDPOINT = "https://accounts.spotify.com/api/token";
const PLAYLIST_ENDPOINT = "https://api.spotify.com/v1/browse/featured-playlists";

async function getAccessToken() {
  const basic = Buffer.from(`${client_id}:${client_secret}`).toString("base64");

  const response = await fetch(TOKEN_ENDPOINT, {
    method: "POST",
    headers: {
      Authorization: `Basic ${basic}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({
      grant_type: "client_credentials",
    }),
    cache: "no-store",
  });

  return response.json();
}

export async function GET() {
  try {
    const { access_token } = await getAccessToken();

    const playlistResponse = await fetch(PLAYLIST_ENDPOINT, {
      headers: {
        Authorization: `Bearer ${access_token}`,
      },
      next: { revalidate: 3600 },
    });

    const data = await playlistResponse.json();

    return NextResponse.json({
      playlists: data.playlists?.items?.slice(0, 5) || [],
    });
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch Spotify data" }, { status: 500 });
  }
}