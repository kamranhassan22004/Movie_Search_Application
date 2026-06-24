'use client'
import MovieCard from './MovieCard'

function SkeletonCard() {
  return (
    <div style={{ flexShrink: 0, width: 140 }}>
      <div className="skeleton" style={{ width: 140, height: 210 }} />
      <div className="skeleton" style={{ height: 11, marginTop: 8, width: 100 }} />
      <div className="skeleton" style={{ height: 10, marginTop: 5, width: 60 }} />
    </div>
  )
}

export default function ScrollRow({ title, movies, loading, onCardClick }) {
  return (
    <section className="px-5 py-6">
      <h2 className="text-[17px] font-bold mb-4 flex items-center gap-2">
        <span style={{ width: 3, height: 18, background: 'var(--red)', borderRadius: 2, display: 'inline-block' }} />
        {title}
      </h2>
      <div className="scroll-row">
        {loading
          ? Array(6).fill(0).map((_, i) => <SkeletonCard key={i} />)
          : movies.map(m => (
              <MovieCard key={m.imdbID || m.Title} movie={m} onClick={onCardClick} />
            ))
        }
      </div>
    </section>
  )
}
