'use client'
import { posterUrl } from '../lib/omdb'

export default function DetailModal({ movie, inWatchlist, onClose, onToggleWatchlist }) {
  if (!movie) return null
  const poster = posterUrl(movie.Poster)
  const rt = movie.Ratings?.find(r => r.Source === 'Rotten Tomatoes')

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 200,
      background: '#08080f', overflowY: 'auto'
    }}>
      {/* Clean dark header instead of poster backdrop */}
      <div style={{
        height: 100,
        background: 'linear-gradient(135deg, #1a1a2e 0%, #0f0f1a 100%)',
        borderBottom: '1px solid rgba(255,255,255,0.06)'
      }} />

      {/* Close btn */}
      <button
        onClick={onClose}
        style={{
          position: 'fixed', top: 14, left: 14, zIndex: 210,
          background: 'rgba(0,0,0,0.7)', border: '1px solid rgba(255,255,255,0.15)',
          color: '#fff', width: 38, height: 38, borderRadius: '50%',
          cursor: 'pointer', fontSize: 18, display: 'flex', alignItems: 'center', justifyContent: 'center'
        }}
      >
        <i className="ti ti-x" />
      </button>

      {/* Body */}
      <div style={{ marginTop: -40, padding: '0 24px 60px', maxWidth: 860, marginLeft: 'auto', marginRight: 'auto' }}>

        {/* Title ABOVE the poster/info row */}
        <h1 style={{ fontSize: 28, fontWeight: 800, lineHeight: 1.2, marginBottom: 20, paddingTop: 8 }}>
          {movie.Title}
          {movie.Year && movie.Year !== 'N/A' && (
            <span style={{ fontSize: 16, fontWeight: 400, color: 'rgba(255,255,255,0.4)', marginLeft: 10 }}>
              ({movie.Year})
            </span>
          )}
        </h1>

        {/* Poster + Info row */}
        <div style={{ display: 'flex', gap: 24, alignItems: 'flex-start', flexWrap: 'wrap' }}>
          {poster && (
            <div style={{
              width: 160, flexShrink: 0, borderRadius: 14,
              overflow: 'hidden', border: '1px solid rgba(255,255,255,0.12)',
              boxShadow: '0 20px 60px rgba(0,0,0,0.6)'
            }}>
              <img src={poster} alt={movie.Title} style={{ width: '100%', display: 'block' }} />
            </div>
          )}

          <div style={{ flex: 1, minWidth: 220 }}>
            {movie.Genre && movie.Genre !== 'N/A' && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 14 }}>
                {movie.Genre.split(',').map(g => (
                  <span key={g} style={{ padding: '3px 11px', borderRadius: 20, fontSize: 12, background: 'rgba(229,56,59,0.12)', border: '1px solid rgba(229,56,59,0.25)', color: 'var(--red)' }}>
                    {g.trim()}
                  </span>
                ))}
              </div>
            )}

            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginBottom: 14 }}>
              {movie.imdbRating && movie.imdbRating !== 'N/A' && (
                <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.55)', display: 'flex', alignItems: 'center', gap: 5 }}>
                  <i className="ti ti-star" style={{ color: 'var(--gold)' }} />
                  <strong style={{ color: '#fff' }}>{movie.imdbRating}</strong> IMDb
                </div>
              )}
              {rt && (
                <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.55)', display: 'flex', alignItems: 'center', gap: 5 }}>
                  <i className="ti ti-flame" />
                  <strong style={{ color: '#fff' }}>{rt.Value}</strong> RT
                </div>
              )}
              {movie.Runtime && movie.Runtime !== 'N/A' && (
                <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.55)', display: 'flex', alignItems: 'center', gap: 5 }}>
                  <i className="ti ti-clock" />
                  <strong style={{ color: '#fff' }}>{movie.Runtime}</strong>
                </div>
              )}
            </div>

            {movie.Plot && movie.Plot !== 'N/A' && (
              <p style={{ fontSize: 14, lineHeight: 1.75, color: 'rgba(255,255,255,0.75)', marginBottom: 20 }}>{movie.Plot}</p>
            )}

            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <button
                onClick={onToggleWatchlist}
                style={{
                  background: inWatchlist ? 'rgba(229,56,59,0.25)' : 'var(--red)',
                  color: '#fff', border: inWatchlist ? '1px solid rgba(229,56,59,0.4)' : 'none',
                  padding: '10px 22px', borderRadius: 50, fontSize: 13, fontWeight: 600,
                  cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 7
                }}
              >
                <i className={`ti ti-bookmark${inWatchlist ? '-off' : ''}`} />
                {inWatchlist ? 'Remove from Watchlist' : 'Add to Watchlist'}
              </button>
            </div>
          </div>
        </div>

        {movie.Actors && movie.Actors !== 'N/A' && (
          <div style={{ marginTop: 32, padding: 20, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 14 }}>
            <h2 style={{ fontSize: 16, fontWeight: 700, marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ width: 3, height: 16, background: 'var(--red)', borderRadius: 2, display: 'inline-block' }} />
              Cast & Crew
            </h2>
            <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.65)', lineHeight: 1.7 }}>{movie.Actors}</p>
            {movie.Director && movie.Director !== 'N/A' && (
              <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.4)', marginTop: 6 }}>
                Director: <span style={{ color: 'rgba(255,255,255,0.75)', fontWeight: 600 }}>{movie.Director}</span>
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  )
}