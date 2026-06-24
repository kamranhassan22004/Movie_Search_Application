const KEY = process.env.OMDB_KEY
const BASE = process.env.OMDB_BASE_URL

export async function GET(request) {
  const { searchParams } = new URL(request.url)
  const q = searchParams.get('s')
  const page = searchParams.get('page') || 1
  if (!q) return Response.json({ error: 'Missing query' }, { status: 400 })

  const res = await fetch(`${BASE}?apikey=${KEY}&s=${encodeURIComponent(q)}&type=movie&page=${page}`)
  const data = await res.json()
  return Response.json(data)
}
