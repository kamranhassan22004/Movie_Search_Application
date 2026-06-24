const KEY = process.env.OMDB_KEY
const BASE = process.env.OMDB_BASE_URL

export async function GET(request) {
  const { searchParams } = new URL(request.url)
  const t = searchParams.get('t')
  if (!t) return Response.json({ error: 'Missing title' }, { status: 400 })

  const res = await fetch(`${BASE}?apikey=${KEY}&t=${encodeURIComponent(t)}&type=movie`)
  const data = await res.json()
  return Response.json(data)
}
