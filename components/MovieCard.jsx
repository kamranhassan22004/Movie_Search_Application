'use client'
import { posterUrl } from '../lib/omdb'

export default function MovieCard({ movie, onClick }) {
  const poster = posterUrl(movie.Poster)
  const rating = movie.imdbRating && movie.imdbRating !== 'N/A'
    ? parseFloat(movie.imdbRating).toFixed(1)
    : '?'

  return (
    <div
      className="movie-card flex-shrink-0 w-[140px] cursor-pointer"
      onClick={() => onClick(movie.imdbID || movie.id)}
    >
      <div
        className="card-img relative w-[140px] h-[210px] rounded-xl overflow-hidden border border-white/8"
        style={{ background: '#1a1a2e' }}
      >
        {poster ? (
          <img src={poster} alt={movie.Title} className="w-full h-full object-cover" loading="lazy" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-4xl">🎬</div>
        )}
        <div
          className="absolute top-2 right-2 flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-bold"
          style={{ background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(4px)', color: 'var(--gold)' }}
        >
          <i className="ti ti-star" style={{ fontSize: 10 }} />
          {rating}
        </div>
      </div>
      <div className="mt-2">
        <p className="text-[12px] font-semibold truncate text-white">{movie.Title}</p>
        <p className="text-[11px] mt-0.5" style={{ color: 'rgba(255,255,255,0.4)' }}>{movie.Year}</p>
      </div>
    </div>
  )
}
