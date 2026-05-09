const Header = () => {
  return (
    <header
      className='relative overflow-hidden bg-gem-dark text-white'
      style={{ minHeight: '220px' }}
    >
      {/* Decorative large background text */}
      <div
        className='absolute inset-0 flex items-center justify-center pointer-events-none select-none'
        aria-hidden
      >
        <span
          className='text-white font-serif font-bold leading-none tracking-tighter'
          style={{ fontSize: 'clamp(80px, 18vw, 200px)', opacity: 0.04 }}
        >
          GEM
        </span>
      </div>

      {/* Accent line top */}
      <div className='h-1 w-full bg-amber' />

      <div className='relative max-w-7xl mx-auto px-6 md:px-12 py-12 flex flex-col md:flex-row md:items-end md:justify-between gap-6'>
        <div>
          <div className='flex items-center gap-3 mb-3'>
            <span className='w-8 h-px bg-amber block' />
            <span className='text-amber text-xs font-sans font-medium tracking-[0.2em] uppercase'>
              Fine Jewellery &amp; Gemstones
            </span>
          </div>
          <h1 className='font-serif text-4xl md:text-6xl font-bold text-white leading-none mb-2'>
            Sun<span className='text-amber italic'>Jewellery</span>
          </h1>
          <p className='text-white/60 font-sans text-sm tracking-wide'>
            Rare stones. Extraordinary pieces. Curated for collectors.
          </p>
        </div>

        <div className='flex gap-6 text-center md:text-right'>
          {[
            { value: '12+', label: 'Pieces' },
            { value: 'GIA', label: 'Certified' },
            { value: '8', label: 'Origins' },
          ].map(({ value, label }) => (
            <div key={label}>
              <div className='font-serif text-2xl font-bold text-amber'>{value}</div>
              <div className='text-white/50 text-xs font-sans uppercase tracking-widest'>{label}</div>
            </div>
          ))}
        </div>
      </div>
    </header>
  )
}

export default Header
