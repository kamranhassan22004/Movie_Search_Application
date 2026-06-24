export async function searchMovies(query, page = 1) {
  const res = await fetch(`/api/search?s=${encodeURIComponent(query)}&page=${page}`)
  return res.json()
}

export async function getMovie(id) {
  const res = await fetch(`/api/movie?i=${id}`)
  return res.json()
}

export async function getByTitle(title) {
  const res = await fetch(`/api/title?t=${encodeURIComponent(title)}`)
  return res.json()
}

export function posterUrl(url) {
  return url && url !== 'N/A' ? url : null
}

export const CLASSICS = ['The Godfather','Pulp Fiction','Forrest Gump','Inception','The Dark Knight','Interstellar','Goodfellas','Fight Club']
export const ACTION   = ['Mad Max Fury Road','John Wick','Die Hard','The Avengers','Mission Impossible','Top Gun Maverick','Heat','Gladiator']
export const SCIFI    = ['Blade Runner 2049','The Matrix','Arrival','Dune','Alien','Ex Machina','Gravity','Interstellar']
