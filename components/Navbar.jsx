'use client'
import { useState } from 'react'

export default function Navbar({ watchlistCount, onSearch, onWatchlist, onHome }) {
  const [q, setQ] = useState('')

  const handleKey = (e) => {
    if (e.key === 'Enter' && q.trim()) onSearch(q.trim())
  }

  return (
    <nav style={{
      position: 'sticky', top: 0, zIndex: 100,
      backdropFilter: 'blur(20px)',
      background: 'rgba(8,8,15,0.9)',
      borderBottom: '1px solid rgba(255,255,255,0.08)',
      padding: '0 20px',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      height: 58
    }}>
      <div
        onClick={onHome}
        className="cursor-pointer text-[20px] font-black tracking-[3px] text-white"
      >
        CINE<span style={{ color: 'var(--red)' }}>VERSE</span>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={onWatchlist}
          style={{
            background: 'none', border: '1px solid rgba(255,255,255,0.15)',
            color: 'rgba(255,255,255,0.7)', padding: '6px 14px',
            borderRadius: 50, fontSize: 13, cursor: 'pointer',
            display: 'flex', alignItems: 'center', gap: 6
          }}
        >
          <i className="ti ti-bookmark" />
          Watchlist
          <span style={{
            background: 'var(--red)', color: '#fff', borderRadius: '50%',
            width: 18, height: 18, display: 'flex', alignItems: 'center',
            justifyContent: 'center', fontSize: 10, fontWeight: 700
          }}>
            {watchlistCount}
          </span>
        </button>

        <div style={{ position: 'relative' }}>
          <input
            value={q}
            onChange={e => setQ(e.target.value)}
            onKeyDown={handleKey}
            placeholder="Search movies..."
            style={{
              background: 'rgba(255,255,255,0.07)',
              border: '1px solid rgba(255,255,255,0.1)',
              color: '#fff', padding: '8px 38px 8px 14px',
              borderRadius: 50, fontSize: 13, width: 190, outline: 'none'
            }}
          />
          <i
            className="ti ti-search"
            onClick={() => q.trim() && onSearch(q.trim())}
            style={{
              position: 'absolute', right: 12, top: '50%',
              transform: 'translateY(-50%)',
              color: 'rgba(255,255,255,0.4)', fontSize: 16, cursor: 'pointer'
            }}
          />
        </div>
      </div>
    </nav>
  )
}
