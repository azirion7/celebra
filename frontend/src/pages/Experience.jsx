import { useParams } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { getCelebra } from '../services/api'
import Loader from '../components/ui/Loader'
import Acte1Entree   from '../components/actes/Acte1Entree'
import Acte2Portrait from '../components/actes/Acte2Portrait'
import Acte3Galerie  from '../components/actes/Acte3Galerie'
import ActePromesse  from '../components/actes/ActePromesse'

export default function Experience() {
  const { linkId }  = useParams()
  const [celebra,   setCelebra]  = useState(null)
  const [loading,   setLoading]  = useState(true)
  const [acteActuel, setActe]    = useState(1) // 1→2→3→promesse

  useEffect(() => {
    getCelebra(linkId)
      .then(r => setCelebra(r.data))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [linkId])

  if (loading) return <Loader message="On prépare quelque chose de magique... ✨" />

  if (!celebra) return (
    <div style={{
      minHeight: '100vh', background: 'var(--navy)',
      display: 'flex', alignItems: 'center',
      justifyContent: 'center', padding: '24px',
    }}>
      <p style={{ color: 'var(--subtitle)', textAlign: 'center' }}>
        Cette Célébra n'existe pas.
      </p>
    </div>
  )

  const next = () => setActe(a => a + 1)

  return (
    <div className={`theme-${celebra.theme}`} style={{ minHeight: '100vh' }}>
      {acteActuel === 1 && (
        <Acte1Entree celebra={celebra} onNext={next} />
      )}
      {acteActuel === 2 && (
        <Acte2Portrait celebra={celebra} onNext={next} />
      )}
      {acteActuel === 3 && (
        <Acte3Galerie celebra={celebra} onNext={next} />
      )}
      {acteActuel === 4 && (
        <ActePromesse celebra={celebra} linkId={linkId} />
      )}
    </div>
  )
}