export default function StepBar({ current, total }) {
  return (
    <div style={{ padding: '0 24px', marginBottom: '8px' }}>
      {/* Texte */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        marginBottom: '8px',
      }}>
        <span style={{ color: 'var(--subtitle)', fontSize: '12px' }}>
          Étape {current} sur {total}
        </span>
        <span style={{ color: 'var(--gold)', fontSize: '12px', fontWeight: 'bold' }}>
          {Math.round((current / total) * 100)}%
        </span>
      </div>

      {/* Barre */}
      <div style={{
        height: '3px',
        background: 'rgba(212,165,53,0.15)',
        borderRadius: '99px',
        overflow: 'hidden',
      }}>
        <div style={{
          height: '100%',
          width: `${(current / total) * 100}%`,
          background: 'linear-gradient(90deg, var(--gold), var(--gold-light))',
          borderRadius: '99px',
          transition: 'width 0.4s ease',
        }} />
      </div>

      {/* Points étapes */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        marginTop: '8px',
      }}>
        {Array.from({ length: total }, (_, i) => (
          <div key={i} style={{
            width: '8px', height: '8px',
            borderRadius: '50%',
            background: i < current
              ? 'var(--gold)'
              : 'rgba(212,165,53,0.2)',
            transition: 'background 0.3s',
          }} />
        ))}
      </div>
    </div>
  )
}