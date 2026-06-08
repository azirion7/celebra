import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

// Qualité flottante animée
function FloatingQuality({ word, index, total }) {
  const angle = (index / total) * 360
  const radius = 110
  const x = Math.cos((angle * Math.PI) / 180) * radius
  const y = Math.sin((angle * Math.PI) / 180) * radius

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0, x: 0, y: 0 }}
      animate={{ opacity: 1, scale: 1, x, y }}
      transition={{
        delay: index * 0.4 + 0.5,
        duration: 0.6,
        type: 'spring',
      }}
      style={{
        position: 'absolute',
        background: 'rgba(212,165,53,0.12)',
        border: '1px solid rgba(212,165,53,0.4)',
        borderRadius: '99px',
        padding: '8px 16px',
        fontSize: '13px',
        fontWeight: '600',
        color: 'var(--t-accent)',
        whiteSpace: 'nowrap',
        boxShadow: '0 4px 20px rgba(212,165,53,0.15)',
      }}
    >
      {word}
    </motion.div>
  )
}

export default function Acte2Portrait({ celebra, onNext }) {
  const [phase, setPhase]           = useState('qualities') // qualities → message → button
  const [messageVisible, setMsg]    = useState(false)
  const [showButton, setShowButton] = useState(false)
  const [charCount, setChar]        = useState(0)

  const qualities = celebra.qualities || []
  const message   = celebra.message   || ''

  // Phase 1 → 2 : après affichage des qualités
  useEffect(() => {
    const delay = qualities.length * 400 + 1500
    const t = setTimeout(() => setPhase('message'), delay)
    return () => clearTimeout(t)
  }, [qualities.length])

  // Écriture lettre par lettre du message
  useEffect(() => {
    if (phase !== 'message') return
    if (charCount >= message.length) {
      setTimeout(() => setShowButton(true), 800)
      return
    }
    const t = setTimeout(() => setChar(c => c + 1), 28)
    return () => clearTimeout(t)
  }, [phase, charCount, message.length])

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '60px 24px 40px',
      textAlign: 'center',
      position: 'relative',
      overflow: 'hidden',
    }}>

      {/* ── Phase 1 : Qualités flottantes ── */}
      <AnimatePresence>
        {phase === 'qualities' && (
          <motion.div
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.5 }}
            style={{ width: '100%' }}
          >
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              style={{
                color: 'var(--t-accent)',
                fontSize: '11px',
                letterSpacing: '3px',
                fontWeight: 'bold',
                marginBottom: '60px',
              }}
            >
              💛 CE QUE TU ES
            </motion.p>

            {/* Cercle avec qualités */}
            <div style={{
              position: 'relative',
              width: '280px',
              height: '280px',
              margin: '0 auto',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              {/* Cercle central */}
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.6 }}
                style={{
                  width: '90px', height: '90px',
                  background: 'linear-gradient(135deg, var(--t-accent), var(--t-accent2))',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '36px',
                  boxShadow: '0 0 40px rgba(212,165,53,0.4)',
                  zIndex: 2,
                }}
              >
                ✨
              </motion.div>

              {/* Qualités autour */}
              {qualities.map((q, i) => (
                <FloatingQuality
                  key={q}
                  word={q}
                  index={i}
                  total={qualities.length}
                />
              ))}
            </div>

            {/* Prénom en bas */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              style={{
                color: 'var(--t-text)',
                fontSize: '18px',
                fontFamily: 'Georgia, serif',
                marginTop: '60px',
                opacity: 0.6,
              }}
            >
              {celebra.person_name}, c'est toi. 💛
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Phase 2 : Message qui s'écrit ── */}
      <AnimatePresence>
        {phase === 'message' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            style={{ maxWidth: '420px', width: '100%' }}
          >
            <motion.p
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              style={{
                color: 'var(--t-accent)',
                fontSize: '11px',
                letterSpacing: '3px',
                fontWeight: 'bold',
                marginBottom: '32px',
              }}
            >
              💌 UN MESSAGE POUR TOI
            </motion.p>

            {/* Carte message */}
            <div style={{
              background: 'rgba(212,165,53,0.06)',
              border: '1px solid rgba(212,165,53,0.2)',
              borderRadius: '20px',
              padding: '28px 24px',
              marginBottom: '32px',
              minHeight: '140px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <p style={{
                color: 'var(--t-text)',
                fontSize: '17px',
                lineHeight: '1.7',
                fontFamily: 'Georgia, serif',
                fontStyle: 'italic',
              }}>
                "{message.substring(0, charCount)}
                {charCount < message.length && (
                  <span style={{
                    display: 'inline-block',
                    width: '2px', height: '18px',
                    background: 'var(--t-accent)',
                    marginLeft: '2px',
                    verticalAlign: 'middle',
                    animation: 'blink 1s infinite',
                  }} />
                )}"
              </p>
            </div>

            {/* Contributeurs */}
            {celebra.contributors && celebra.contributors.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                style={{ marginBottom: '24px' }}
              >
                <p style={{
                  color: 'var(--t-accent)',
                  fontSize: '11px',
                  letterSpacing: '2px',
                  marginBottom: '12px',
                }}>
                  👥 ILS PENSENT À TOI
                </p>
                <div style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px',
                }}>
                  {celebra.contributors.map(c => (
                    <div key={c.id} style={{
                      background: 'rgba(255,255,255,0.04)',
                      border: '1px solid rgba(255,255,255,0.08)',
                      borderRadius: '14px',
                      padding: '14px 16px',
                      textAlign: 'left',
                    }}>
                      <p style={{
                        color: 'var(--t-accent)',
                        fontSize: '12px',
                        fontWeight: 'bold',
                        marginBottom: '4px',
                      }}>
                        {c.contributor_name}
                      </p>
                      <p style={{
                        color: 'var(--t-text)',
                        fontSize: '14px',
                        lineHeight: '1.5',
                        opacity: 0.85,
                        fontStyle: 'italic',
                      }}>
                        "{c.message}"
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Bouton suivant */}
            <AnimatePresence>
              {showButton && (
                <motion.button
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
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
                    width: '100%',
                  }}
                >
                  Voir les souvenirs 📸
                </motion.button>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50%       { opacity: 0; }
        }
      `}</style>
    </div>
  )
}