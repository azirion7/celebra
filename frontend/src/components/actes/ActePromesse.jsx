import { useState } from 'react'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import { updatePromise } from '../../services/api'

export default function ActePromesse({ celebra, linkId }) {
  const [texte,   setTexte]   = useState('')
  const [saved,   setSaved]   = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSave = async () => {
    if (!texte.trim()) { toast.error('Écris ton intention'); return }
    setLoading(true)
    try {
      await updatePromise(linkId, texte)
      setSaved(true)
      toast.success('🌟 Ta promesse est sauvegardée !')
    } catch {
      toast.error('Erreur. Réessaie.')
    } finally {
      setLoading(false)
    }
  }

  const shareWhatsApp = () => {
    const text = `🎁 Je viens de vivre quelque chose de magique !\n\nCréé avec CÉLÉBRA ✨\n"Offre une expérience, pas juste un message."`
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank')
  }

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
      <div style={{ maxWidth: '420px', width: '100%' }}>

        {/* Icône */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', duration: 0.6 }}
          style={{ fontSize: '56px', marginBottom: '24px' }}
        >
          🌟
        </motion.div>

        {/* Message du créateur */}
        {celebra.promise_text && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            style={{
              background: 'rgba(212,165,53,0.08)',
              border: '1px solid rgba(212,165,53,0.25)',
              borderRadius: '16px',
              padding: '20px',
              marginBottom: '32px',
            }}
          >
            <p style={{
              color: 'var(--t-accent)',
              fontSize: '11px',
              letterSpacing: '2px',
              marginBottom: '10px',
            }}>
              💌 UN MOT POUR TA NOUVELLE ANNÉE
            </p>
            <p style={{
              color: 'var(--t-text)',
              fontSize: '16px',
              lineHeight: '1.7',
              fontFamily: 'Georgia, serif',
              fontStyle: 'italic',
            }}>
              "{celebra.promise_text}"
            </p>
          </motion.div>
        )}

        {/* Zone promesse */}
        {!saved ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <p style={{
              color: 'var(--t-text)',
              fontSize: '16px',
              lineHeight: '1.6',
              marginBottom: '20px',
              opacity: 0.85,
            }}>
              Et toi, {celebra.person_name} ?<br />
              <span style={{ color: 'var(--t-accent)' }}>
                Quelle est ta promesse pour cette nouvelle année ?
              </span>
            </p>

            <textarea
              rows={4}
              placeholder="Je promets de..."
              value={texte}
              onChange={e => setTexte(e.target.value)}
              maxLength={300}
              style={{
                resize: 'none',
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(212,165,53,0.3)',
                borderRadius: '14px',
                color: 'var(--t-text)',
                padding: '14px 16px',
                fontSize: '15px',
                width: '100%',
                outline: 'none',
                marginBottom: '16px',
                fontFamily: 'Georgia, serif',
              }}
            />

            <button
              onClick={handleSave}
              disabled={loading}
              style={{
                background: 'linear-gradient(135deg, var(--t-accent), var(--t-accent2))',
                border: 'none', borderRadius: '99px',
                padding: '16px', fontSize: '16px',
                fontWeight: 'bold', color: 'var(--navy)',
                cursor: 'pointer', width: '100%',
                opacity: loading ? 0.7 : 1,
              }}
            >
              {loading ? '⏳ Sauvegarde...' : '🌟 Sauvegarder ma promesse'}
            </button>
          </motion.div>
        ) : (
          /* Écran après sauvegarde */
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <p style={{
              color: 'var(--t-text)',
              fontSize: '18px',
              lineHeight: '1.6',
              marginBottom: '8px',
              fontFamily: 'Georgia, serif',
            }}>
              Belle année, {celebra.person_name} ! 🎉
            </p>
            <p style={{
              color: 'var(--t-accent)',
              fontSize: '14px',
              marginBottom: '32px',
              fontStyle: 'italic',
            }}>
              Ta promesse est sauvegardée. ✨
            </p>

            {/* Partager */}
            <button
              onClick={shareWhatsApp}
              style={{
                background: '#25D366',
                border: 'none', borderRadius: '99px',
                padding: '16px', fontSize: '15px',
                fontWeight: 'bold', color: 'white',
                cursor: 'pointer', width: '100%',
                marginBottom: '12px',
              }}
            >
              📲 Partager cette expérience
            </button>

            <p style={{
              color: 'var(--subtitle)',
              fontSize: '12px',
              marginTop: '24px',
              fontStyle: 'italic',
            }}>
              CÉLÉBRA by AZIRION<br />
              "Offre une expérience, pas juste un message."
            </p>
          </motion.div>
        )}
      </div>
    </div>
  )
}