import { useParams } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import { getContributorInfo, addContributor } from '../services/api'
import Loader from '../components/ui/Loader'

export default function Contribute() {
  const { linkId } = useParams()
  const [info,    setInfo]    = useState(null)
  const [loading, setLoading] = useState(true)
  const [sending, setSending] = useState(false)
  const [done,    setDone]    = useState(false)
  const [form,    setForm]    = useState({ contributor_name: '', message: '' })

  useEffect(() => {
    getContributorInfo(linkId)
      .then(r => setInfo(r.data))
      .catch(() => toast.error('Célébra non trouvée'))
      .finally(() => setLoading(false))
  }, [linkId])

  const handleSend = async () => {
    if (!form.contributor_name.trim() || !form.message.trim()) {
      toast.error('Remplis ton prénom et ton message')
      return
    }
    setSending(true)
    try {
      await addContributor(linkId, form)
      setDone(true)
      toast.success('💌 Message envoyé !')
    } catch (e) {
      const msg = e?.response?.data?.detail || 'Erreur. Réessaie.'
      toast.error(msg)
    } finally {
      setSending(false)
    }
  }

  if (loading) return <Loader message="Chargement..." />

  if (!info) return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center',
      justifyContent: 'center', background: 'var(--navy)', padding: '24px' }}>
      <p style={{ color: 'var(--subtitle)', textAlign: 'center' }}>
        Cette Célébra n'existe pas ou n'est plus disponible.
      </p>
    </div>
  )

  // ── Écran de succès après envoi ───────────────────────
  if (done) return (
    <div style={{
      minHeight: '100vh', background: 'var(--navy)',
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      padding: '40px 24px', textAlign: 'center',
    }}>
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring' }}
        style={{ fontSize: '64px', marginBottom: '24px' }}
      >
        💌
      </motion.div>
      <h2 style={{ color: 'var(--cream)', fontSize: '22px', marginBottom: '12px' }}>
        Message envoyé !
      </h2>
      <p style={{ color: 'var(--subtitle)', fontSize: '14px',
        lineHeight: '1.6', maxWidth: '300px' }}>
        Ton message rejoindra la Célébra de{' '}
        <span style={{ color: 'var(--gold)' }}>{info.person_name}</span>.
        Elle sera touchée. 🌟
      </p>
      <p style={{ color: 'var(--subtitle)', fontSize: '11px',
        marginTop: '40px', fontStyle: 'italic' }}>
        CÉLÉBRA by AZIRION
      </p>
    </div>
  )

  // ── Formulaire contributeur ───────────────────────────
  return (
    <div style={{
      minHeight: '100vh',
      background: 'var(--navy)',
      padding: '40px 24px',
    }}>
      <div style={{ maxWidth: '440px', margin: '0 auto' }}>

        {/* En-tête */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ textAlign: 'center', marginBottom: '40px' }}
        >
          <div style={{ fontSize: '48px', marginBottom: '16px' }}>💌</div>
          <h1 style={{ color: 'var(--cream)', fontSize: '20px', marginBottom: '8px' }}>
            Tu es invité(e) !
          </h1>
          <p style={{ color: 'var(--subtitle)', fontSize: '14px', lineHeight: '1.6' }}>
            Ajoute ton message à la Célébra de{' '}
            <span style={{ color: 'var(--gold)', fontWeight: 'bold' }}>
              {info.person_name}
            </span>
          </p>
        </motion.div>

        {/* Formulaire */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}
        >
          <div>
            <label style={labelStyle}>Ton prénom *</label>
            <input
              type="text"
              placeholder="Comment tu t'appelles ?"
              value={form.contributor_name}
              onChange={e => setForm(f => ({ ...f, contributor_name: e.target.value }))}
              maxLength={30}
            />
          </div>

          <div>
            <label style={labelStyle}>
              Ton message *{' '}
              <span style={{ color: 'var(--subtitle)', fontWeight: 'normal' }}>
                ({form.message.length}/200)
              </span>
            </label>
            <textarea
              rows={5}
              placeholder={`Écris quelque chose de sincère pour ${info.person_name}...`}
              value={form.message}
              onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
              maxLength={200}
              style={{ resize: 'none' }}
            />
          </div>

          <button
            className="btn-gold"
            onClick={handleSend}
            disabled={sending}
            style={{ opacity: sending ? 0.7 : 1 }}
          >
            {sending ? '⏳ Envoi...' : '💌 Envoyer mon message'}
          </button>
        </motion.div>

        <p style={{
          color: 'var(--subtitle)',
          fontSize: '11px',
          textAlign: 'center',
          marginTop: '32px',
          fontStyle: 'italic',
        }}>
          CÉLÉBRA by AZIRION · Offre une expérience, pas juste un message.
        </p>
      </div>
    </div>
  )
}

const labelStyle = {
  display: 'block',
  color: 'var(--subtitle)',
  fontSize: '12px',
  fontWeight: 'bold',
  letterSpacing: '0.5px',
  marginBottom: '8px',
}