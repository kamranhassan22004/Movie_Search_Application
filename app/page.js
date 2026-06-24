'use client'
import { useState, useEffect, useCallback } from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import ScrollRow from '../components/ScrollRow'
import MovieCard from '../components/MovieCard'
import DetailModal from '../components/DetailModal'
import { searchMovies, getMovie, getByTitle, CLASSICS, ACTION, SCIFI } from '../lib/omdb'

function Toast({ msg }) {
  return <div id="toast" className={msg ? 'show' : ''} style={{ display: msg ? 'block' : 'none' }}>{msg}</div>
}

export default function Home() {
  const [view, setView] = useState('home') // home | search | watchlist
  const [classics, setClassics] = useState([])
  const [action, setAction] = useState([])
  const [scifi, setScifi] = useState([])
  const [heroMovie, setHeroMovie] = useState(null)
  const [loading, setLoading] = useState(true)
  const [searchResults, setSearchResults] = useState([])
  const [searchQuery, setSearchQuery] = useState('')
  const [searchTotal, setSearchTotal] = useState(0)
  const [searchPage, setSearchPage] = useState(1)
  const [searchLoading, setSearchLoading] = useState(false)
  const [detailMovie, setDetailMovie] = useState(null)
  const [watchlist, setWatchlist] = useState([])
  const [toast, setToast] = useState('')

  useEffect(() => {
    const wl = JSON.parse(localStorage.getItem('cv_wl') || '[]')
    setWatchlist(wl)
  }, [])

  useEffect(() => {
    async function load() {
      setLoading(true)
      const [c, a, s] = await Promise.all([
        Promise.all(CLASSICS.map(t => getByTitle(t))),
        Promise.all(ACTION.map(t => getByTitle(t))),
        Promise.all(SCIFI.map(t => getByTitle(t))),
      ])
      const cf = c.filter(m => m?.Response === 'True')
      const af = a.filter(m => m?.Response === 'True')
      const sf = s.filter(m => m?.Response === 'True')
      setClassics(cf)
      setAction(af)
      setScifi(sf)
      if (cf[0]) setHeroMovie(cf[0])
      setLoading(false)
    }
    load()
  }, [])

  const showToast = (msg) => {
    setToast(msg)
    setTimeout(() => setToast(''), 2600)
  }

  const openDetail = useCallback(async (id) => {
    const m = await getMovie(id)
    if (m?.Response === 'True') setDetailMovie(m)
  }, [])

  const closeDetail = () => setDetailMovie(null)

  const toggleWatchlist = () => {
    if (!detailMovie) return
    const existing = watchlist.find(x => x.imdbID === detailMovie.imdbID)
    let newWL
    if (existing) {
      newWL = watchlist.filter(x => x.imdbID !== detailMovie.imdbID)
      showToast('Removed from watchlist')
    } else {
      newWL = [...watchlist, detailMovie]
      showToast('Added to watchlist!')
    }
    setWatchlist(newWL)
    localStorage.setItem('cv_wl', JSON.stringify(newWL))
  }

  const doSearch = useCallback(async (q, page = 1) => {
    if (!q.trim()) return
    setSearchQuery(q)
    setSearchPage(page)
    setView('search')
    setSearchLoading(true)
    setSearchResults([])
    const data = await searchMovies(q, page)
    setSearchLoading(false)
    if (data?.Response === 'True') {
      setSearchResults(data.Search || [])
      setSearchTotal(parseInt(data.totalResults || 0))
    } else {
      setSearchResults([])
      setSearchTotal(0)
    }
  }, [])

  const totalPages = Math.min(Math.ceil(searchTotal / 10), 100)

  const inWatchlist = detailMovie ? !!watchlist.find(x => x.imdbID === detailMovie?.imdbID) : false

  return (
    <>
      {/* HOME */}
      {view === 'home' && (
        <div>
          <Navbar
            watchlistCount={watchlist.length}
            onSearch={(q) => doSearch(q, 1)}
            onWatchlist={() => setView('watchlist')}
            onHome={() => setView('home')}
          />
          <Hero movie={heroMovie} onDetails={openDetail} />
          <ScrollRow title="Popular Classics" movies={classics} loading={loading} onCardClick={openDetail} />
          <div style={{ background: 'rgba(255,255,255,0.02)', borderRadius: 16, margin: '0 20px', padding: '22px 0' }}>
            <ScrollRow title="Action Hits" movies={action} loading={loading} onCardClick={openDetail} />
          </div>
          <ScrollRow title="Sci-Fi Picks" movies={scifi} loading={loading} onCardClick={openDetail} />
        </div>
      )}

      {/* SEARCH */}
      {view === 'search' && (
        <div>
          <Navbar
            watchlistCount={watchlist.length}
            onSearch={(q) => doSearch(q, 1)}
            onWatchlist={() => setView('watchlist')}
            onHome={() => setView('home')}
          />
          <div style={{ padding: '20px' }}>
            <button
              onClick={() => setView('home')}
              style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.12)', color: 'rgba(255,255,255,0.7)', padding: '7px 16px', borderRadius: 50, fontSize: 13, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 6, marginBottom: 20 }}
            >
              <i className="ti ti-arrow-left" /> Home
            </button>

            <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 4 }}>Results for "{searchQuery}"</h2>
            <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.4)', marginBottom: 18 }}>
              {searchLoading ? 'Searching...' : `${searchTotal.toLocaleString()} results`}
            </p>

            {searchLoading ? (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: 16 }}>
                {Array(10).fill(0).map((_, i) => (
                  <div key={i}>
                    <div className="skeleton" style={{ width: '100%', height: 210 }} />
                    <div className="skeleton" style={{ height: 11, marginTop: 8, width: '80%' }} />
                    <div className="skeleton" style={{ height: 10, marginTop: 5, width: '50%' }} />
                  </div>
                ))}
              </div>
            ) : searchResults.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '60px 20px', color: 'rgba(255,255,255,0.35)', fontSize: 14 }}>
                <i className="ti ti-mood-sad" style={{ fontSize: 40, display: 'block', marginBottom: 10 }} />
                No results found. Try a different title.
              </div>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: 16 }}>
                {searchResults.map(m => <MovieCard key={m.imdbID} movie={m} onClick={openDetail} />)}
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && !searchLoading && (
              <div style={{ display: 'flex', justifyContent: 'center', gap: 6, marginTop: 24, flexWrap: 'wrap' }}>
                {searchPage > 1 && (
                  <button onClick={() => doSearch(searchQuery, searchPage - 1)} style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', width: 36, height: 36, borderRadius: 10, cursor: 'pointer', fontSize: 13 }}>
                    <i className="ti ti-chevron-left" />
                  </button>
                )}
                {[searchPage - 1, searchPage, searchPage + 1].filter(p => p >= 1 && p <= totalPages).map(p => (
                  <button
                    key={p}
                    onClick={() => doSearch(searchQuery, p)}
                    style={{ background: p === searchPage ? 'var(--red)' : 'rgba(255,255,255,0.07)', border: `1px solid ${p === searchPage ? 'var(--red)' : 'rgba(255,255,255,0.1)'}`, color: '#fff', width: 36, height: 36, borderRadius: 10, cursor: 'pointer', fontSize: 13, fontWeight: 600 }}
                  >
                    {p}
                  </button>
                ))}
                {searchPage < totalPages && (
                  <button onClick={() => doSearch(searchQuery, searchPage + 1)} style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', width: 36, height: 36, borderRadius: 10, cursor: 'pointer', fontSize: 13 }}>
                    <i className="ti ti-chevron-right" />
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* WATCHLIST */}
      {view === 'watchlist' && (
        <div>
          <Navbar
            watchlistCount={watchlist.length}
            onSearch={(q) => doSearch(q, 1)}
            onWatchlist={() => setView('watchlist')}
            onHome={() => setView('home')}
          />
          <div style={{ padding: 20 }}>
            <button
              onClick={() => setView('home')}
              style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.12)', color: 'rgba(255,255,255,0.7)', padding: '7px 16px', borderRadius: 50, fontSize: 13, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 6, marginBottom: 20 }}
            >
              <i className="ti ti-arrow-left" /> Home
            </button>
            <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 18 }}>My Watchlist</h2>
            {watchlist.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '60px 20px', color: 'rgba(255,255,255,0.35)', fontSize: 14 }}>
                <i className="ti ti-bookmark" style={{ fontSize: 40, display: 'block', marginBottom: 10 }} />
                Your watchlist is empty
              </div>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: 16 }}>
                {watchlist.map(m => <MovieCard key={m.imdbID} movie={m} onClick={openDetail} />)}
              </div>
            )}
          </div>
        </div>
      )}

      {/* DETAIL MODAL */}
      {detailMovie && (
        <DetailModal
          movie={detailMovie}
          inWatchlist={inWatchlist}
          onClose={closeDetail}
          onToggleWatchlist={toggleWatchlist}
        />
      )}

      {/* TOAST */}
      {toast && (
        <div style={{
          position: 'fixed', bottom: 20, right: 20,
          background: '#1a1a2e', border: '1px solid rgba(255,255,255,0.12)',
          color: '#fff', padding: '11px 16px', borderRadius: 12,
          fontSize: 13, zIndex: 9999
        }}>
          {toast}
        </div>
      )}
    </>
  )
}
