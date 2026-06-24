const KEY = process.env.OMDB_KEY
const BASE = process.env.OMDB_BASE_URL

export async function GET(request) {
  const { searchParams } = new URL(request.url)
  const id = searchParams.get('i')
  if (!id) return Response.json({ error: 'Missing id' }, { status: 400 })

  const res = await fetch(`${BASE}?apikey=${KEY}&i=${id}&plot=full`)
  const data = await res.json()
  return Response.json(data)
  
}
