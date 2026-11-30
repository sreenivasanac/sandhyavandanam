import { Fragment } from 'react'
import { Link } from 'react-router-dom'
import { panchanga } from '../lib/panchanga'
import { placeOf } from '../lib/places'
import { useSettings } from '../lib/settings'

/** Today's computed pañcāṅga, so the user can check it against their own calendar.
 *  In Settings it previews the detailed saṅkalpam; on the Saṅkalpam step it lists, at a glance, the values the mantra recites. */
export function PanchangaPanel({ onStep = false }: { onStep?: boolean }) {
  const s = useSettings()
  const pl = placeOf(s)
  if (!pl) return null
  const p = panchanga(new Date(), pl.lat, pl.lon, s.calendar)
  const rows: [string, string][] = [['Saṃvatsara', p.samvatsara], ['Ayana', p.ayana], ['Ṛtu', p.rtu], ['Māsa', (p.adhika ? 'adhika ' : '') + p.masa], ['Pakṣa', p.paksha], ['Tithi', p.tithi], ['Vāra', p.vara], ['Nakṣatra', p.nakshatra]]
  return (
    <div className={onStep ? 'mt-4 rounded-2xl p-4' : 'mt-2 rounded-2xl p-4'} style={{ background: 'var(--wash)' }}>
      <p className="mb-2 text-sm font-semibold">{onStep ? 'Today’s pañcāṅga in this saṅkalpam' : 'Today'} for {pl.approx ? `the ${pl.label} time zone` : pl.label}</p>
      <dl className="grid grid-cols-[auto_1fr] gap-x-5 gap-y-1">
        {rows.map(([k, v]) => <Fragment key={k}><dt className="muted text-sm">{k}</dt><dd className="font-serif">{v}</dd></Fragment>)}
      </dl>
      <p className="muted mt-3 text-sm">
        Taken at today's sunrise, Lahiri ayanāṃśa. Check it against your pañcāṅgam once.
        {onStep && <> <Link className="underline" style={{ color: 'var(--kumkum)' }} to="/settings">Change the place or switch it off</Link>.</>}
      </p>
    </div>
  )
}
