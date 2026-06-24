'use client'
import { posterUrl } from '../lib/omdb'

export default function Hero({ movie, onDetails }) {
  if (!movie) return (
    <div style={{ height: 400, background: 'linear-gradient(to top, #08080f, #1a1a2e)', display: 'flex', alignItems: 'flex-end', padding: 28 }}>
      <div>
        <div style={{ fontSize: 28, fontWeight: 800, marginBottom: 10 }}>Discover Movies Beyond the Ordinary</div>
        <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 14 }}>Search a title to get started.</p>
      </div>
    </div>
  )

  const poster = posterUrl(movie.Poster)

  return (
    <div style={{ height: 400, position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'flex-end' }}>
      {poster && (
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: `url(${poster})`,
          backgroundSize: 'cover', backgroundPosition: 'center',
          filter: 'blur(2px) scale(1.05)',
        }} />
      )}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(to top, #08080f 0%, rgba(8,8,15,0.7) 50%, rgba(8,8,15,0.3) 100%)'
      }} />
      <div style={{ position: 'relative', padding: '28px 24px', maxWidth: 580 }}>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 6,
          background: 'rgba(229,56,59,0.2)', border: '1px solid rgba(229,56,59,0.4)',
          color: 'var(--red)', padding: '4px 12px', borderRadius: 20,
          fontSize: 12, fontWeight: 600, marginBottom: 10
        }}>
          <i className="ti ti-flame" /> Featured
        </div>

        <h1 style={{ fontSize: 28, fontWeight: 800, lineHeight: 1.2, marginBottom: 8 }}>{movie.Title}</h1>

        <div style={{ display: 'flex', gap: 10, marginBottom: 14, flexWrap: 'wrap' }}>
          {movie.imdbRating && movie.imdbRating !== 'N/A' && (
            <span style={{ padding: '3px 10px', borderRadius: 20, fontSize: 12, fontWeight: 600, background: 'rgba(244,162,97,0.15)', border: '1px solid rgba(244,162,97,0.3)', color: 'var(--gold)' }}>
              ★ {movie.imdbRating}
            </span>
          )}
          {movie.Year && <span style={{ padding: '3px 10px', borderRadius: 20, fontSize: 12, fontWeight: 600, background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.15)', color: 'rgba(255,255,255,0.8)' }}>{movie.Year}</span>}
          {movie.Genre && <span style={{ padding: '3px 10px', borderRadius: 20, fontSize: 12, fontWeight: 600, background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.15)', color: 'rgba(255,255,255,0.8)' }}>{movie.Genre.split(',')[0]}</span>}
        </div>

        {movie.Plot && movie.Plot !== 'N/A' && (
          <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.65)', lineHeight: 1.6, maxHeight: 52, overflow: 'hidden', marginBottom: 16 }}>
            {movie.Plot}
          </p>
        )}

        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <button
            onClick={() => onDetails(movie.imdbID)}
            style={{ background: 'var(--red)', color: '#fff', border: 'none', padding: '10px 22px', borderRadius: 50, fontSize: 13, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 7 }}
          >
            <i className="ti ti-info-circle" /> View Details
          </button>
        </div>
      </div>
    </div>
  )
}
