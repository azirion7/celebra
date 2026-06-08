import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Acte3Galerie({ celebra, onNext }) {
  const [current, setCurrent] = useState(0)
  const photos = celebra.photos || []

  // Pas de photos → passe directement
  if (photos.length === 0) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '40px 24px',
        textAlign: 'center',
      }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <p style={{ fontSize: '48px', marginBottom: '16px' }}>✨</p>
          <p style={{ color: 'var(--t-text)', fontSize: '18px',
            fontFamily: 'Georgia', marginBottom: '32px' }}>
            Une belle Célébra pour {celebra.person_name} !
          </p>
          <button
            onClick={onNext}
            style={{
              background: 'linear-gradient(135deg, var(--t-accent), var(--t-accent2))',
              border: 'none', borderRadius: '99px',
              padding: '16px 40px', fontSize: '16px',
              fontWeight: 'bold', color: 'var(--navy)', cursor: 'pointer',
            }}
          >
            La promesse 🌟
          </button>
        </motion.div>
      </div>
    )
  }

  const prev = () => setCurrent(c => (c - 1 + photos.length) % photos.length)
  const next  = () => setCurrent(c => (c + 1) % photos.length)

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '40px 24px',
    }}>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        style={{
          color: 'var(--t-accent)',
          fontSize: '11px',
          letterSpacing: '3px',
          fontWeight: 'bold',
          marginBottom: '32px',
          textAlign: 'center',
        }}
      >
        📸 VOS SOUVENIRS
      </motion.p>

      {/* Carte photo principale */}
      <div style={{ position: 'relative', width: '100%', maxWidth: '400px' }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, scale: 0.92, x: 40 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.92, x: -40 }}
            transition={{ duration: 0.35 }}
            style={{
              background: 'var(--card-dark)',
              borderRadius: '24px',
              overflow: 'hidden',
              border: '1px solid rgba(212,165,53,0.2)',
              boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
            }}
          >
            {/* Photo */}
            <div style={{ position: 'relative', paddingTop: '75%' }}>
              <img
                src={photos[current].url}
                alt={photos[current].caption || ''}
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                }}
              />
              {/* Overlay dégradé bas */}
              <div style={{
                position: 'absolute',
                bottom: 0, left: 0, right: 0,
                height: '60%',
                background: 'linear-gradient(transparent, rgba(7,17,42,0.8))',
              }} />
            </div>

            {/* Légende */}
            {photos[current].caption && (
              <div style={{ padding: '16px 20px' }}>
                <p style={{
                  color: 'var(--t-text)',
                  fontSize: '14px',
                  fontFamily: 'Georgia, serif',
                  fontStyle: 'italic',
                  textAlign: 'center',
                  opacity: 0.85,
                }}>
                  {photos[current].caption}
                </p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Navigation flèches */}
        {photos.length > 1 && (
          <>
            <button
              onClick={prev}
              style={arrowStyle('left')}
            >
              ‹
            </button>
            <button
              onClick={next}
              style={arrowStyle('right')}
            >
              ›
            </button>
          </>
        )}
      </div>

      {/* Indicateurs points */}
      {photos.length > 1 && (
        <div style={{
          display: 'flex',
          gap: '8px',
          marginTop: '20px',
          justifyContent: 'center',
        }}>
          {photos.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              style={{
                width: i === current ? '24px' : '8px',
                height: '8px',
                borderRadius: '99px',
                background: i === current
                  ? 'var(--t-accent)'
                  : 'rgba(212,165,53,0.25)',
                border: 'none',
                cursor: 'pointer',
                transition: 'all 0.3s',
                padding: 0,
              }}
            />
          ))}
        </div>
      )}

      {/* Compteur */}
      <p style={{
        color: 'var(--t-accent)',
        fontSize: '12px',
        marginTop: '12px',
        opacity: 0.7,
      }}>
        {current + 1} / {photos.length}
      </p>

      {/* Bouton suivant */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        onClick={onNext}
        style={{
          background: 'linear-gradient(135deg, var(--t-accent), var(--t-accent2))',
          border: 'none', borderRadius: '99px',
          padding: '16px 40px', fontSize: '16px',
          fontWeight: 'bold', color: 'var(--navy)',
          cursor: 'pointer', marginTop: '32px',
          width: '100%', maxWidth: '400px',
        }}
      >
        La promesse 🌟
      </motion.button>
    </div>
  )
}

const arrowStyle = (side) => ({
  position: 'absolute',
  top: '50%',
  [side]: '12px',
  transform: 'translateY(-50%)',
  background: 'rgba(0,0,0,0.5)',
  border: '1px solid rgba(212,165,53,0.3)',
  borderRadius: '50%',
  width: '40px',
  height: '40px',
  color: 'var(--gold)',
  fontSize: '24px',
  cursor: 'pointer',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  zIndex: 2,
  lineHeight: 1,
})