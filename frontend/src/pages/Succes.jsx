import { useLocation, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'

export default function Succes() {
  const { state }  = useLocation()
  const navigate   = useNavigate()

  // Si on arrive sans state (accès direct à l'URL)
  if (!state) {
    navigate('/')
    return null
  }

  const { celebra_url, contributor_url, person_name } = state

  const copyToClipboard = (text, label) => {
    navigator.clipboard.writeText(text)
    toast.success(`${label} copié !`)
  }

  const shareWhatsApp = (url, type) => {
    const messages = {
      celebra: `🎁 J'ai créé quelque chose de spécial pour toi ✨\n\n${url}\n\n— Créé avec CÉLÉBRA`,
      contributor: `💌 Tu es invité(e) à contribuer à la Célébra de ${person_name} !\n\nAjoute ton message ici 👇\n\n${url}`,
    }
    const encoded = encodeURIComponent(messages[type])
    window.open(`https://wa.me/?text=${encoded}`, '_blank')
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'var(--navy)',
      padding: '40px 24px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
    }}>

      {/* Animation succès */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', duration: 0.6 }}
        style={{
          width: '90px', height: '90px',
          background: 'linear-gradient(135deg, var(--gold), var(--gold-light))',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '40px',
          marginBottom: '24px',
          boxShadow: '0 0 60px rgba(212,165,53,0.4)',
        }}
      >
        🎉
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        style={{
          color: 'var(--cream)',
          fontSize: '24px',
          textAlign: 'center',
          marginBottom: '8px',
        }}
      >
        Ta Célébra est prête !
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        style={{
          color: 'var(--subtitle)',
          fontSize: '14px',
          textAlign: 'center',
          marginBottom: '40px',
          maxWidth: '320px',
          lineHeight: '1.6',
        }}
      >
        Envoie le lien à {person_name} sur WhatsApp.
        Elle vivra quelque chose d'inoubliable. ✨
      </motion.p>

      {/* Lien principal */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        style={{ width: '100%', maxWidth: '440px', marginBottom: '16px' }}
      >
        <p style={{
          color: 'var(--gold)',
          fontSize: '11px',
          fontWeight: 'bold',
          letterSpacing: '1.5px',
          marginBottom: '10px',
        }}>
          🎁 LIEN POUR {person_name.toUpperCase()}
        </p>

        <div style={{
          background: 'var(--card-dark)',
          border: '1px solid rgba(212,165,53,0.25)',
          borderRadius: '14px',
          padding: '14px 16px',
          marginBottom: '10px',
          wordBreak: 'break-all',
          color: 'var(--subtitle)',
          fontSize: '13px',
        }}>
          {celebra_url}
        </div>

        <div style={{ display: 'flex', gap: '8px' }}>
          <button
            className="btn-gold"
            onClick={() => shareWhatsApp(celebra_url, 'celebra')}
            style={{ flex: 2 }}
          >
            📲 Envoyer sur WhatsApp
          </button>
          <button
            className="btn-outline"
            onClick={() => copyToClipboard(celebra_url, 'Lien')}
            style={{ flex: 1 }}
          >
            📋 Copier
          </button>
        </div>
      </motion.div>

      {/* Lien contributeur */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        style={{
          width: '100%',
          maxWidth: '440px',
          background: 'rgba(212,165,53,0.05)',
          border: '1px solid rgba(212,165,53,0.15)',
          borderRadius: '16px',
          padding: '20px',
          marginBottom: '32px',
        }}
      >
        <p style={{
          color: 'var(--gold)',
          fontSize: '11px',
          fontWeight: 'bold',
          letterSpacing: '1.5px',
          marginBottom: '6px',
        }}>
          👥 LIEN POUR LES AMIS
        </p>
        <p style={{
          color: 'var(--subtitle)',
          fontSize: '13px',
          lineHeight: '1.5',
          marginBottom: '12px',
        }}>
          Envoie ce lien à ses proches pour qu'ils ajoutent
          leurs messages à sa Célébra.
        </p>

        <div style={{
          background: 'var(--card-dark)',
          borderRadius: '10px',
          padding: '10px 14px',
          marginBottom: '10px',
          wordBreak: 'break-all',
          color: 'var(--subtitle)',
          fontSize: '12px',
        }}>
          {contributor_url}
        </div>

        <div style={{ display: 'flex', gap: '8px' }}>
          <button
            className="btn-outline"
            onClick={() => shareWhatsApp(contributor_url, 'contributor')}
            style={{ flex: 2, fontSize: '13px', padding: '12px' }}
          >
            📲 Partager aux amis
          </button>
          <button
            className="btn-outline"
            onClick={() => copyToClipboard(contributor_url, 'Lien contributeur')}
            style={{ flex: 1, fontSize: '13px', padding: '12px' }}
          >
            📋
          </button>
        </div>
      </motion.div>

      {/* Bouton voir la célébra */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        style={{ width: '100%', maxWidth: '440px' }}
      >
        <button
          className="btn-outline"
          onClick={() => {
            const linkId = celebra_url.split('/p/')[1]
            navigate(`/p/${linkId}`)
          }}
        >
          👁️ Prévisualiser la Célébra
        </button>

        <button
          onClick={() => navigate('/')}
          style={{
            background: 'none',
            border: 'none',
            color: 'var(--subtitle)',
            fontSize: '13px',
            cursor: 'pointer',
            width: '100%',
            marginTop: '16px',
            padding: '8px',
          }}
        >
          Créer une autre Célébra →
        </button>
      </motion.div>

      {/* Footer */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        style={{
          color: 'var(--subtitle)',
          fontSize: '11px',
          marginTop: '32px',
          textAlign: 'center',
          fontStyle: 'italic',
        }}
      >
        CÉLÉBRA by AZIRION · "Offre une expérience, pas juste un message."
      </motion.p>
    </div>
  )
}