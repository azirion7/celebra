import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'

// ── Données de la démo ────────────────────────────────────
const DEMO_QUALITIES = ['Courageuse', 'Lumineuse', 'Rare', 'Précieuse']

export default function Home() {
  const navigate = useNavigate()

  return (
    <div style={{ minHeight: '100vh', background: 'var(--navy)', overflowX: 'hidden' }}>

      {/* ── HERO ─────────────────────────────────────────── */}
      <section style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '40px 24px',
        textAlign: 'center',
        position: 'relative',
      }}>

        {/* Cercle lumineux en arrière-plan */}
        <div style={{
          position: 'absolute',
          top: '20%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '300px',
          height: '300px',
          background: 'radial-gradient(circle, rgba(212,165,53,0.12) 0%, transparent 70%)',
          borderRadius: '50%',
          pointerEvents: 'none',
        }} />

        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div style={{
            width: '80px', height: '80px',
            background: 'linear-gradient(135deg, var(--gold), var(--gold-light))',
            borderRadius: '24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '36px',
            margin: '0 auto 24px',
            boxShadow: '0 0 40px rgba(212,165,53,0.3)',
          }}>
            🎁
          </div>
        </motion.div>

        {/* Titre */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          style={{
            fontSize: 'clamp(36px, 8vw, 64px)',
            fontWeight: 'bold',
            letterSpacing: '6px',
            color: 'var(--cream)',
            marginBottom: '8px',
          }}
        >
          CÉLÉBRA
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          style={{
            color: 'var(--gold)',
            fontSize: '14px',
            letterSpacing: '2px',
            marginBottom: '16px',
            fontStyle: 'italic',
          }}
        >
          Offre une expérience, pas juste un message.
        </motion.p>

        {/* Séparateur */}
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: '60px' }}
          transition={{ duration: 0.8, delay: 0.6 }}
          style={{
            height: '2px',
            background: 'linear-gradient(90deg, var(--gold), var(--gold-light))',
            borderRadius: '99px',
            margin: '0 auto 32px',
          }}
        />

        {/* Sous-titre */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          style={{
            color: 'var(--subtitle)',
            fontSize: '16px',
            lineHeight: '1.7',
            maxWidth: '340px',
            marginBottom: '48px',
          }}
        >
          Crée une célébration personnalisée en 5 minutes.
          Un lien magique à envoyer sur WhatsApp.
        </motion.p>

        {/* CTA principal */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="btn-gold"
          style={{ maxWidth: '320px', fontSize: '17px', padding: '18px 32px' }}
          onClick={() => navigate('/creer')}
        >
          ✨ Créer une Célébra
        </motion.button>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1 }}
          style={{ color: 'var(--subtitle)', fontSize: '12px', marginTop: '16px' }}
        >
          Gratuit • Sans inscription • Prêt en 5 minutes
        </motion.p>
      </section>

      {/* ── DÉMO MINI ────────────────────────────────────── */}
      <section style={{ padding: '0 24px 80px' }}>

        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          style={{
            textAlign: 'center',
            color: 'var(--gold)',
            fontSize: '13px',
            letterSpacing: '2px',
            marginBottom: '32px',
          }}
        >
          VOICI CE QUE TU OFFRES
        </motion.h2>

        {/* Carte démo — aperçu de l'expérience */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{
            background: 'linear-gradient(160deg, #132040, #0D1B3E)',
            border: '1px solid rgba(212,165,53,0.25)',
            borderRadius: '24px',
            padding: '32px 24px',
            maxWidth: '400px',
            margin: '0 auto',
            boxShadow: '0 20px 60px rgba(0,0,0,0.4)',
          }}
        >
          {/* Acte 1 — mini */}
          <div style={{ textAlign: 'center', marginBottom: '28px' }}>
            <p style={{ color: 'var(--subtitle)', fontSize: '10px', letterSpacing: '2px', marginBottom: '8px' }}>
              🕊️ UNE EXPÉRIENCE EN 3 ACTES
            </p>
            <h3 style={{
              fontSize: '28px',
              fontWeight: 'bold',
              background: 'linear-gradient(135deg, var(--gold), var(--gold-light))',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              letterSpacing: '3px',
            }}>
              SARAH
            </h3>
            <p style={{ color: 'var(--subtitle)', fontSize: '12px', marginTop: '4px' }}>
              25 ans · Anniversaire
            </p>
          </div>

          {/* Séparateur */}
          <div style={{
            height: '1px',
            background: 'rgba(212,165,53,0.2)',
            margin: '0 0 24px',
          }} />

          {/* Acte 2 — qualités */}
          <div style={{ marginBottom: '24px' }}>
            <p style={{ color: 'var(--subtitle)', fontSize: '10px', letterSpacing: '2px', marginBottom: '12px' }}>
              💛 CE QUE TU ES
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {DEMO_QUALITIES.map((q, i) => (
                <motion.span
                  key={q}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  style={{
                    background: 'rgba(212,165,53,0.12)',
                    border: '1px solid rgba(212,165,53,0.3)',
                    color: 'var(--gold)',
                    borderRadius: '99px',
                    padding: '6px 14px',
                    fontSize: '13px',
                    fontWeight: '500',
                  }}
                >
                  {q}
                </motion.span>
              ))}
            </div>
          </div>

          {/* Message */}
          <div style={{
            background: 'rgba(212,165,53,0.06)',
            border: '1px solid rgba(212,165,53,0.15)',
            borderRadius: '14px',
            padding: '16px',
            marginBottom: '24px',
          }}>
            <p style={{ color: 'var(--subtitle)', fontSize: '10px', letterSpacing: '1px', marginBottom: '8px' }}>
              💌 MESSAGE
            </p>
            <p style={{ color: 'var(--cream)', fontSize: '14px', lineHeight: '1.6', fontStyle: 'italic' }}>
              "Tu es la lumière de notre famille. Que cette année t'apporte tout ce que tu mérites."
            </p>
          </div>

          {/* Déclaration */}
          <div style={{
            background: 'linear-gradient(135deg, var(--gold), var(--gold-light))',
            borderRadius: '14px',
            padding: '16px',
          }}>
            <p style={{ color: 'var(--navy)', fontSize: '10px', fontWeight: 'bold', letterSpacing: '1px', marginBottom: '6px' }}>
              ✨ CÉLÉBRA by AZIRION
            </p>
            <p style={{ color: 'var(--navy)', fontSize: '13px', fontStyle: 'italic' }}>
              Offre une expérience, pas juste un message.
            </p>
          </div>
        </motion.div>
      </section>

      {/* ── COMMENT ÇA MARCHE ────────────────────────────── */}
      <section style={{
        padding: '0 24px 80px',
        borderTop: '1px solid rgba(212,165,53,0.1)',
        paddingTop: '60px',
      }}>
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          style={{
            textAlign: 'center',
            color: 'var(--gold)',
            fontSize: '13px',
            letterSpacing: '2px',
            marginBottom: '40px',
          }}
        >
          COMMENT ÇA MARCHE
        </motion.h2>

        {[
          { num: '01', title: 'Tu remplis', desc: 'Prénom, photos, message, qualités. 5 minutes max.' },
          { num: '02', title: 'On génère', desc: 'Un lien unique et magique est créé instantanément.' },
          { num: '03', title: 'Tu envoies', desc: 'Tu partages le lien sur WhatsApp. Elle clique. La magie commence.' },
        ].map((step, i) => (
          <motion.div
            key={step.num}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15 }}
            style={{
              display: 'flex',
              gap: '20px',
              alignItems: 'flex-start',
              marginBottom: '32px',
              maxWidth: '400px',
              margin: '0 auto 28px',
            }}
          >
            <div style={{
              minWidth: '48px', height: '48px',
              background: 'rgba(212,165,53,0.12)',
              border: '1px solid rgba(212,165,53,0.3)',
              borderRadius: '14px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--gold)',
              fontSize: '13px',
              fontWeight: 'bold',
            }}>
              {step.num}
            </div>
            <div>
              <p style={{ color: 'var(--cream)', fontWeight: 'bold', fontSize: '16px', marginBottom: '4px' }}>
                {step.title}
              </p>
              <p style={{ color: 'var(--subtitle)', fontSize: '14px', lineHeight: '1.5' }}>
                {step.desc}
              </p>
            </div>
          </motion.div>
        ))}

        {/* CTA bas de page */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          style={{ textAlign: 'center', marginTop: '48px' }}
        >
          <button
            className="btn-gold"
            style={{ maxWidth: '320px' }}
            onClick={() => navigate('/creer')}
          >
            🎁 Créer ma Célébra maintenant
          </button>
          <p style={{ color: 'var(--subtitle)', fontSize: '11px', marginTop: '12px' }}>
            CÉLÉBRA by AZIRION · Cotonou, Bénin 🇧🇯
          </p>
        </motion.div>
      </section>

    </div>
  )
}