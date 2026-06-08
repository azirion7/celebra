import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

// Confettis légers
function Confettis({ theme }) {
  const colors = {
    royal:   ['#D4A535', '#EDC869', '#F5EFE0', '#8DA0C0'],
    douceur: ['#F4A7C3', '#F9CDD8', '#FFE4EE', '#D4A535'],
    energie: ['#FF6B2B', '#FFD700', '#FF4500', '#FFA500'],
  }
  const palette = colors[theme] || colors.royal

  return (
    <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', overflow: 'hidden' }}>
      {Array.from({ length: 24 }, (_, i) => (
        <motion.div
          key={i}
          initial={{
            x: `${Math.random() * 100}vw`,
            y: -20,
            rotate: Math.random() * 360,
            opacity: 1,
          }}
          animate={{
            y: '110vh',
            rotate: Math.random() * 720,
            opacity: [1, 1, 0],
          }}
          transition={{
            duration: 3 + Math.random() * 3,
            delay: Math.random() * 2,
            ease: 'linear',
          }}
          style={{
            position: 'absolute',
            width: `${6 + Math.random() * 8}px`,
            height: `${6 + Math.random() * 8}px`,
            background: palette[Math.floor(Math.random() * palette.length)],
            borderRadius: Math.random() > 0.5 ? '50%' : '2px',
          }}
        />
      ))}
    </div>
  )
}

// Prénom qui s'écrit lettre par lettre
function AnimatedName({ name }) {
  const [visibleCount, setVisible] = useState(0)

  useEffect(() => {
    if (visibleCount >= name.length) return
    const t = setTimeout(() => setVisible(v => v + 1), 120)
    return () => clearTimeout(t)
  }, [visibleCount, name.length])

  return (
    <div style={{
      fontSize: 'clamp(40px, 12vw, 80px)',
      fontWeight: 'bold',
      letterSpacing: '6px',
      fontFamily: 'Georgia, serif',
      display: 'flex',
      justifyContent: 'center',
      flexWrap: 'wrap',
    }}>
      {name.toUpperCase().split('').map((letter, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 20 }}
          animate={i < visibleCount ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.3 }}
          style={{
            background: 'linear-gradient(135deg, var(--t-accent), var(--t-accent2))',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            display: 'inline-block',
            filter: i < visibleCount
              ? 'drop-shadow(0 0 12px rgba(212,165,53,0.6))'
              : 'none',
          }}
        >
          {letter === ' ' ? '\u00A0' : letter}
        </motion.span>
      ))}
    </div>
  )
}

export default function Acte1Entree({ celebra, onNext }) {
  const [showButton, setShowButton] = useState(false)
  const nameLength = celebra.person_name.length

  // Affiche le bouton après l'animation du prénom + 1s
  useEffect(() => {
    const delay = nameLength * 120 + 1800
    const t = setTimeout(() => setShowButton(true), delay)
    return () => clearTimeout(t)
  }, [nameLength])

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '40px 24px',
      textAlign: 'center',
      position: 'relative',
      overflow: 'hidden',
    }}>
      <Confettis theme={celebra.theme} />

      {/* Cercle lumineux */}
      <div style={{
        position: 'absolute',
        width: '400px', height: '400px',
        background: 'radial-gradient(circle, rgba(212,165,53,0.15) 0%, transparent 70%)',
        borderRadius: '50%',
        pointerEvents: 'none',
      }} />

      {/* Acte label */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        style={{
          color: 'var(--t-accent)',
          fontSize: '11px',
          letterSpacing: '3px',
          fontWeight: 'bold',
          marginBottom: '32px',
        }}
      >
        🎁 UNE CÉLÉBRA POUR
      </motion.p>

      {/* Prénom animé */}
      <AnimatedName name={celebra.person_name} />

      {/* Occasion + âge */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: nameLength * 0.12 + 0.5 }}
        style={{ marginTop: '16px' }}
      >
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          background: 'rgba(212,165,53,0.1)',
          border: '1px solid rgba(212,165,53,0.3)',
          borderRadius: '99px',
          padding: '8px 20px',
        }}>
          <span style={{ color: 'var(--t-accent)', fontSize: '14px', fontWeight: '500' }}>
            {celebra.occasion}
          </span>
          {celebra.age_label && (
            <>
              <span style={{ color: 'rgba(212,165,53,0.4)' }}>·</span>
              <span style={{ color: 'var(--t-text)', fontSize: '14px', opacity: 0.8 }}>
                {celebra.age_label}
              </span>
            </>
          )}
        </div>
      </motion.div>

      {/* Séparateur */}
      <motion.div
        initial={{ width: 0, opacity: 0 }}
        animate={{ width: '60px', opacity: 1 }}
        transition={{ delay: nameLength * 0.12 + 1, duration: 0.8 }}
        style={{
          height: '2px',
          background: 'linear-gradient(90deg, var(--t-accent), var(--t-accent2))',
          borderRadius: '99px',
          margin: '32px auto',
        }}
      />

      {/* Bouton continuer */}
      <AnimatePresence>
        {showButton && (
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            onClick={onNext}
            style={{
              background: 'linear-gradient(135deg, var(--t-accent), var(--t-accent2))',
              border: 'none',
              borderRadius: '99px',
              padding: '16px 40px',
              fontSize: '16px',
              fontWeight: 'bold',
              color: 'var(--navy)',
              cursor: 'pointer',
              boxShadow: '0 8px 32px rgba(212,165,53,0.35)',
            }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
          >
            Découvrir ✨
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  )
}