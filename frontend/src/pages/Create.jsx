import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import toast from 'react-hot-toast'
import StepBar from '../components/ui/StepBar'
import { createCelebra, uploadPhoto } from '../services/api'

// ── Constantes ────────────────────────────────────────────
const OCCASIONS = [
  { value: 'anniversaire', label: '🎂 Anniversaire' },
  { value: 'mariage',      label: '💍 Mariage' },
  { value: 'diplome',      label: '🎓 Diplôme' },
  { value: 'naissance',    label: '👶 Naissance' },
  { value: 'carriere',     label: '💼 Nouvelle carrière' },
  { value: 'autre',        label: '🎉 Autre' },
]

const THEMES = [
  { value: 'royal',    label: '👑 Royal',    colors: ['#07112A', '#D4A535'] },
  { value: 'douceur',  label: '🌸 Douceur',  colors: ['#2D0A1E', '#F4A7C3'] },
  { value: 'energie',  label: '🔥 Énergie',  colors: ['#1A0800', '#FF6B2B'] },
]

const QUALITY_SUGGESTIONS = [
  'Courageuse', 'Lumineuse', 'Drôle', 'Forte', 'Généreuse',
  'Belle', 'Rare', 'Précieuse', 'Battante', 'Sage',
  'Doux', 'Brillant', 'Fidèle', 'Créatif', 'Déterminé',
]

const TOTAL_STEPS = 5

// ── Composant principal ───────────────────────────────────
export default function Create() {
  const navigate = useNavigate()
  const [step, setStep]       = useState(1)
  const [loading, setLoading] = useState(false)
  const [linkId, setLinkId]   = useState(null)

  // Données du formulaire
  const [form, setForm] = useState({
    creator_email: '',
    person_name:   '',
    occasion:      '',
    age_label:     '',
    theme:         'royal',
    qualities:     [],
    message:       '',
    promise_text:  '',
  })
  const [photos,       setPhotos]       = useState([]) // fichiers File
  const [qualityInput, setQualityInput] = useState('')

  // ── Helpers ─────────────────────────────────────────────
  const update = (key, val) => setForm(f => ({ ...f, [key]: val }))

  const addQuality = (q) => {
    const trimmed = q.trim()
    if (!trimmed || form.qualities.includes(trimmed)) return
    if (form.qualities.length >= 5) {
      toast.error('Maximum 5 qualités')
      return
    }
    update('qualities', [...form.qualities, trimmed])
    setQualityInput('')
  }

  const removeQuality = (q) =>
    update('qualities', form.qualities.filter(x => x !== q))

  // ── Validation par étape ─────────────────────────────────
  const canNext = () => {
    if (step === 1) return form.person_name.trim() && form.occasion && form.creator_email.trim()
    if (step === 2) return form.theme
    if (step === 3) return form.qualities.length > 0 && form.message.trim()
    return true
  }

  // ── Navigation étapes ────────────────────────────────────
  const next = () => {
    if (!canNext()) { toast.error('Remplis les champs requis'); return }
    if (step < TOTAL_STEPS) setStep(s => s + 1)
    else handleSubmit()
  }
  const prev = () => { if (step > 1) setStep(s => s - 1) }

  // ── Soumission finale ────────────────────────────────────
  const handleSubmit = async () => {
    setLoading(true)
    try {
      // 1. Créer la célébra
      const res = await createCelebra(form)
      const id  = res.data.link_id
      setLinkId(id)

      // 2. Uploader les photos
      for (let i = 0; i < photos.length; i++) {
        await uploadPhoto(id, photos[i].file, photos[i].caption, i)
      }

      toast.success('🎉 Ta Célébra est prête !')
      navigate(`/succes/${id}`, {
        state: {
          celebra_url:     res.data.celebra_url,
          contributor_url: res.data.contributor_url,
          person_name:     form.person_name,
        }
      })
    } catch (e) {
      toast.error('Une erreur est survenue. Réessaie.')
      console.error(e)
    } finally {
      setLoading(false)
    }
  }

  // ── Rendu ────────────────────────────────────────────────
  return (
    <div style={{ minHeight: '100vh', background: 'var(--navy)' }}>

      {/* Header */}
      <div style={{
        padding: '20px 24px 0',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
      }}>
        <button
          onClick={() => step > 1 ? prev() : navigate('/')}
          style={{
            background: 'none', border: 'none',
            color: 'var(--subtitle)', fontSize: '22px',
            cursor: 'pointer', padding: '4px',
          }}
        >
          ←
        </button>
        <div>
          <h1 style={{ color: 'var(--cream)', fontSize: '18px', fontWeight: 'bold' }}>
            Créer une Célébra
          </h1>
          <p style={{ color: 'var(--subtitle)', fontSize: '12px' }}>
            {step === 1 && 'La personne fêtée'}
            {step === 2 && "L'ambiance visuelle"}
            {step === 3 && 'Le portrait'}
            {step === 4 && 'Les souvenirs'}
            {step === 5 && 'La promesse'}
          </p>
        </div>
      </div>

      {/* Barre de progression */}
      <div style={{ padding: '16px 0 0' }}>
        <StepBar current={step} total={TOTAL_STEPS} />
      </div>

      {/* Contenu de l'étape */}
      <div style={{ padding: '24px', maxWidth: '480px', margin: '0 auto' }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.25 }}
          >
            {step === 1 && <Step1 form={form} update={update} />}
            {step === 2 && <Step2 form={form} update={update} />}
            {step === 3 && (
              <Step3
                form={form}
                update={update}
                qualityInput={qualityInput}
                setQualityInput={setQualityInput}
                addQuality={addQuality}
                removeQuality={removeQuality}
              />
            )}
            {step === 4 && <Step4 photos={photos} setPhotos={setPhotos} />}
            {step === 5 && <Step5 form={form} update={update} />}
          </motion.div>
        </AnimatePresence>

        {/* Bouton suivant */}
        <div style={{ marginTop: '32px' }}>
          <button
            className="btn-gold"
            onClick={next}
            disabled={loading}
            style={{ opacity: loading ? 0.7 : 1 }}
          >
            {loading
              ? '⏳ Création en cours...'
              : step === TOTAL_STEPS
                ? '🎉 Générer ma Célébra'
                : 'Continuer →'}
          </button>

          {step > 1 && (
            <button
              className="btn-outline"
              onClick={prev}
              style={{ marginTop: '12px' }}
            >
              ← Retour
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

// ════════════════════════════════════════════════════════
// ÉTAPE 1 — La personne
// ════════════════════════════════════════════════════════
function Step1({ form, update }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div>
        <h2 style={{ color: 'var(--cream)', fontSize: '22px', marginBottom: '6px' }}>
          Pour qui crées-tu cette Célébra ? 🎂
        </h2>
        <p style={{ color: 'var(--subtitle)', fontSize: '14px' }}>
          Ces infos personnalisent toute l'expérience.
        </p>
      </div>

      <div>
        <label style={labelStyle}>Ton email *</label>
        <input
          type="email"
          placeholder="ton@email.com"
          value={form.creator_email}
          onChange={e => update('creator_email', e.target.value)}
        />
        <p style={{ color: 'var(--subtitle)', fontSize: '11px', marginTop: '6px' }}>
          Pour recevoir tes liens par email.
        </p>
      </div>

      <div>
        <label style={labelStyle}>Son prénom *</label>
        <input
          type="text"
          placeholder="Ex: Sarah, Marie, Jean..."
          value={form.person_name}
          onChange={e => update('person_name', e.target.value)}
          maxLength={30}
        />
      </div>

      <div>
        <label style={labelStyle}>Quelle occasion ? *</label>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
          {OCCASIONS.map(o => (
            <button
              key={o.value}
              onClick={() => update('occasion', o.value)}
              style={{
                background: form.occasion === o.value
                  ? 'rgba(212,165,53,0.2)'
                  : 'var(--card-dark)',
                border: `1.5px solid ${form.occasion === o.value
                  ? 'var(--gold)'
                  : 'rgba(255,255,255,0.08)'}`,
                borderRadius: '12px',
                padding: '12px 8px',
                color: form.occasion === o.value ? 'var(--gold)' : 'var(--cream)',
                cursor: 'pointer',
                fontSize: '13px',
                fontWeight: form.occasion === o.value ? 'bold' : 'normal',
                transition: 'all 0.2s',
              }}
            >
              {o.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label style={labelStyle}>Quelle étape elle fête ?</label>
        <input
          type="text"
          placeholder="Ex: 25 ans, 10 ans de mariage..."
          value={form.age_label}
          onChange={e => update('age_label', e.target.value)}
          maxLength={40}
        />
      </div>
    </div>
  )
}

// ════════════════════════════════════════════════════════
// ÉTAPE 2 — L'ambiance
// ════════════════════════════════════════════════════════
function Step2({ form, update }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div>
        <h2 style={{ color: 'var(--cream)', fontSize: '22px', marginBottom: '6px' }}>
          Quelle ambiance ? ✨
        </h2>
        <p style={{ color: 'var(--subtitle)', fontSize: '14px' }}>
          Le thème habille toute l'expérience.
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {THEMES.map(t => (
          <button
            key={t.value}
            onClick={() => update('theme', t.value)}
            style={{
              background: form.theme === t.value
                ? 'rgba(212,165,53,0.1)'
                : 'var(--card-dark)',
              border: `2px solid ${form.theme === t.value
                ? 'var(--gold)'
                : 'rgba(255,255,255,0.08)'}`,
              borderRadius: '16px',
              padding: '16px 20px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
              transition: 'all 0.2s',
            }}
          >
            {/* Aperçu couleurs */}
            <div style={{ display: 'flex', gap: '4px' }}>
              {t.colors.map(c => (
                <div key={c} style={{
                  width: '20px', height: '20px',
                  borderRadius: '50%',
                  background: c,
                  border: '1px solid rgba(255,255,255,0.2)',
                }} />
              ))}
            </div>
            <span style={{
              color: form.theme === t.value ? 'var(--gold)' : 'var(--cream)',
              fontSize: '16px',
              fontWeight: form.theme === t.value ? 'bold' : 'normal',
            }}>
              {t.label}
            </span>
            {form.theme === t.value && (
              <span style={{ marginLeft: 'auto', color: 'var(--gold)' }}>✓</span>
            )}
          </button>
        ))}
      </div>
    </div>
  )
}

// ════════════════════════════════════════════════════════
// ÉTAPE 3 — Le portrait
// ════════════════════════════════════════════════════════
function Step3({ form, update, qualityInput, setQualityInput, addQuality, removeQuality }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div>
        <h2 style={{ color: 'var(--cream)', fontSize: '22px', marginBottom: '6px' }}>
          Son portrait 💛
        </h2>
        <p style={{ color: 'var(--subtitle)', fontSize: '14px' }}>
          Ce sont les mots qu'elle verra s'envoler à l'écran.
        </p>
      </div>

      {/* Qualités */}
      <div>
        <label style={labelStyle}>
          Ses qualités * <span style={{ color: 'var(--subtitle)' }}>({form.qualities.length}/5)</span>
        </label>

        {/* Tags ajoutés */}
        {form.qualities.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '12px' }}>
            {form.qualities.map(q => (
              <span key={q} style={{
                background: 'rgba(212,165,53,0.15)',
                border: '1px solid var(--gold)',
                color: 'var(--gold)',
                borderRadius: '99px',
                padding: '6px 12px',
                fontSize: '13px',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
              }}>
                {q}
                <button
                  onClick={() => removeQuality(q)}
                  style={{
                    background: 'none', border: 'none',
                    color: 'var(--gold)', cursor: 'pointer',
                    fontSize: '14px', padding: '0',
                    lineHeight: 1,
                  }}
                >×</button>
              </span>
            ))}
          </div>
        )}

        {/* Input + bouton */}
        <div style={{ display: 'flex', gap: '8px' }}>
          <input
            type="text"
            placeholder="Tape une qualité..."
            value={qualityInput}
            onChange={e => setQualityInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && addQuality(qualityInput)}
            maxLength={20}
          />
          <button
            onClick={() => addQuality(qualityInput)}
            style={{
              background: 'var(--gold)',
              border: 'none',
              borderRadius: '12px',
              padding: '0 16px',
              color: 'var(--navy)',
              fontWeight: 'bold',
              cursor: 'pointer',
              whiteSpace: 'nowrap',
            }}
          >
            +
          </button>
        </div>

        {/* Suggestions */}
        <div style={{ marginTop: '12px' }}>
          <p style={{ color: 'var(--subtitle)', fontSize: '11px', marginBottom: '8px' }}>
            Suggestions :
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
            {QUALITY_SUGGESTIONS
              .filter(s => !form.qualities.includes(s))
              .slice(0, 8)
              .map(s => (
                <button
                  key={s}
                  onClick={() => addQuality(s)}
                  style={{
                    background: 'var(--card-dark)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    color: 'var(--subtitle)',
                    borderRadius: '99px',
                    padding: '4px 12px',
                    fontSize: '12px',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                  }}
                >
                  + {s}
                </button>
              ))}
          </div>
        </div>
      </div>

      {/* Message */}
      <div>
        <label style={labelStyle}>
          Ton message *
          <span style={{ color: 'var(--subtitle)', fontWeight: 'normal' }}>
            {' '}({form.message.length}/500)
          </span>
        </label>
        <textarea
          rows={5}
          placeholder="Écris depuis le cœur. C'est ce qu'elle va relire le plus souvent..."
          value={form.message}
          onChange={e => update('message', e.target.value)}
          maxLength={500}
          style={{ resize: 'none' }}
        />
      </div>
    </div>
  )
}

// ════════════════════════════════════════════════════════
// ÉTAPE 4 — Les souvenirs (photos)
// ════════════════════════════════════════════════════════
function Step4({ photos, setPhotos }) {
  const handleFiles = (e) => {
    const files = Array.from(e.target.files)
    if (photos.length + files.length > 5) {
      toast.error('Maximum 5 photos')
      return
    }
    const newPhotos = files.map(f => ({
      file: f,
      preview: URL.createObjectURL(f),
      caption: '',
    }))
    setPhotos(p => [...p, ...newPhotos])
  }

  const removePhoto = (idx) =>
    setPhotos(p => p.filter((_, i) => i !== idx))

  const updateCaption = (idx, caption) =>
    setPhotos(p => p.map((ph, i) => i === idx ? { ...ph, caption } : ph))

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div>
        <h2 style={{ color: 'var(--cream)', fontSize: '22px', marginBottom: '6px' }}>
          Les souvenirs 📸
        </h2>
        <p style={{ color: 'var(--subtitle)', fontSize: '14px' }}>
          Jusqu'à 5 photos. Optionnel mais magique.
        </p>
      </div>

      {/* Zone d'upload */}
      {photos.length < 5 && (
        <label style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '12px',
          border: '2px dashed rgba(212,165,53,0.3)',
          borderRadius: '16px',
          padding: '32px',
          cursor: 'pointer',
          transition: 'border-color 0.2s',
        }}>
          <span style={{ fontSize: '32px' }}>📷</span>
          <span style={{ color: 'var(--subtitle)', fontSize: '14px', textAlign: 'center' }}>
            Appuie pour ajouter des photos<br />
            <span style={{ fontSize: '12px' }}>JPG, PNG — max 5MB chacune</span>
          </span>
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={handleFiles}
            style={{ display: 'none' }}
          />
        </label>
      )}

      {/* Aperçu photos */}
      {photos.map((ph, i) => (
        <div key={i} style={{
          background: 'var(--card-dark)',
          borderRadius: '16px',
          overflow: 'hidden',
          border: '1px solid rgba(255,255,255,0.07)',
        }}>
          <div style={{ position: 'relative' }}>
            <img
              src={ph.preview}
              alt=""
              style={{ width: '100%', height: '180px', objectFit: 'cover' }}
            />
            <button
              onClick={() => removePhoto(i)}
              style={{
                position: 'absolute', top: '8px', right: '8px',
                background: 'rgba(0,0,0,0.6)',
                border: 'none', borderRadius: '50%',
                width: '28px', height: '28px',
                color: 'white', cursor: 'pointer', fontSize: '14px',
              }}
            >
              ×
            </button>
          </div>
          <div style={{ padding: '12px' }}>
            <input
              type="text"
              placeholder="Légende (optionnel)..."
              value={ph.caption}
              onChange={e => updateCaption(i, e.target.value)}
              maxLength={60}
              style={{ fontSize: '13px', padding: '10px 12px' }}
            />
          </div>
        </div>
      ))}

      {photos.length === 0 && (
        <p style={{ color: 'var(--subtitle)', fontSize: '13px', textAlign: 'center' }}>
          Tu peux passer cette étape — la Célébra sera quand même belle. ✨
        </p>
      )}
    </div>
  )
}

// ════════════════════════════════════════════════════════
// ÉTAPE 5 — La promesse
// ════════════════════════════════════════════════════════
function Step5({ form, update }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div>
        <h2 style={{ color: 'var(--cream)', fontSize: '22px', marginBottom: '6px' }}>
          La promesse 🌟
        </h2>
        <p style={{ color: 'var(--subtitle)', fontSize: '14px', lineHeight: '1.6' }}>
          Un mot de toi qui sera révélé à la fin de l'expérience.
          Elle pourra y écrire son intention pour l'année.
        </p>
      </div>

      {/* Message de promesse */}
      <div>
        <label style={labelStyle}>
          Un mot pour sa nouvelle année
          <span style={{ color: 'var(--subtitle)', fontWeight: 'normal' }}> (optionnel)</span>
        </label>
        <textarea
          rows={4}
          placeholder="Ex: Dans un an tu seras encore plus forte. Je suis fier de toi..."
          value={form.promise_text}
          onChange={e => update('promise_text', e.target.value)}
          maxLength={300}
          style={{ resize: 'none' }}
        />
      </div>

      {/* Récap */}
      <div style={{
        background: 'rgba(212,165,53,0.06)',
        border: '1px solid rgba(212,165,53,0.2)',
        borderRadius: '16px',
        padding: '20px',
      }}>
        <p style={{ color: 'var(--gold)', fontSize: '12px', fontWeight: 'bold',
          letterSpacing: '1px', marginBottom: '12px' }}>
          📋 RÉCAPITULATIF
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {[
            ['Pour', form.person_name],
            ['Occasion', form.occasion],
            ['Étape', form.age_label || '—'],
            ['Thème', form.theme],
            ['Qualités', form.qualities.join(', ') || '—'],
            ['Photos', `${form.photos?.length || 0} ajoutée(s)`],
          ].map(([k, v]) => (
            <div key={k} style={{ display: 'flex', gap: '8px' }}>
              <span style={{ color: 'var(--subtitle)', fontSize: '13px', minWidth: '70px' }}>{k}</span>
              <span style={{ color: 'var(--cream)', fontSize: '13px', fontWeight: '500' }}>{v}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// ── Styles partagés ───────────────────────────────────────
const labelStyle = {
  display: 'block',
  color: 'var(--subtitle)',
  fontSize: '12px',
  fontWeight: 'bold',
  letterSpacing: '0.5px',
  marginBottom: '8px',
}