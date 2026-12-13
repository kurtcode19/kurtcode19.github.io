import { useEffect, useRef, useState } from 'react'
import Kiosk3DViewer, { KIOSK_SENSORS } from './Kiosk3DViewer'

interface KioskSchematicModalProps {
  initialMode: 'schematic' | '3d'
  initialSensorId?: string
  onClose: () => void
}

function CloseIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  )
}

export default function KioskSchematicModal({
  initialMode,
  initialSensorId,
  onClose,
}: KioskSchematicModalProps) {
  const [mode, setMode] = useState<'schematic' | '3d'>(initialMode)
  const [activeSensorId, setActiveSensorId] = useState<string>(initialSensorId ?? KIOSK_SENSORS[0].id)
  const closeRef = useRef<HTMLButtonElement>(null)

  const activeSensor = KIOSK_SENSORS.find((s) => s.id === activeSensorId) ?? KIOSK_SENSORS[0]

  useEffect(() => {
    document.body.classList.add('modal-open')
    closeRef.current?.focus()
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.classList.remove('modal-open')
    }
  }, [onClose])

  return (
    <div
      className="modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="kiosk-schematic-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="modal-dialog kiosk-schematic-dialog">
        <div className="modal-head">
          <div>
            <h3 id="kiosk-schematic-title" className="display h-md">
              Smart Barangay Health Kiosk — {mode === 'schematic' ? 'GPIO Schematic & Sensors' : 'Interactive 3D Model'}
            </h3>
            <span className="mono-meta">
              Raspberry Pi 4/5 40-pin GPIO · 5 Integrated Health Sensors
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div className="kiosk-mode-switch" role="tablist" aria-label="Kiosk inspector mode">
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'schematic'}
                className={`kiosk-mode-tab${mode === 'schematic' ? ' active' : ''}`}
                onClick={() => setMode('schematic')}
              >
                Schematic &amp; Sensors
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === '3d'}
                className={`kiosk-mode-tab${mode === '3d' ? ' active' : ''}`}
                onClick={() => setMode('3d')}
              >
                3D Model
              </button>
            </div>

            <button
              ref={closeRef}
              type="button"
              className="modal-close"
              onClick={onClose}
              aria-label="Close schematic viewer"
            >
              <CloseIcon />
            </button>
          </div>
        </div>

        {mode === '3d' ? (
          <Kiosk3DViewer
            inModal
            initialSensorId={initialSensorId}
            onOpenSchematic={(sensorId) => {
              if (sensorId) setActiveSensorId(sensorId)
              setMode('schematic')
            }}
          />
        ) : (
          <div className="kiosk-schematic-body">
            <div className="modal-media modal-media-stage" style={{ marginBottom: '16px' }}>
              <img
                src="/assets/capstone/kiosk-schematic.jpg"
                alt="Raspberry Pi 4/5 40-pin GPIO pin assignments and wiring schematic for the Smart Barangay Health Monitoring Kiosk"
              />
            </div>

            <div className="kiosk-sensor-tabs" role="tablist" aria-label="Select sensor wiring details">
              {KIOSK_SENSORS.map((sensor) => (
                <button
                  key={sensor.id}
                  type="button"
                  role="tab"
                  aria-selected={activeSensor.id === sensor.id}
                  className={`kiosk-sensor-tab${activeSensor.id === sensor.id ? ' active' : ''}`}
                  onClick={() => setActiveSensorId(sensor.id)}
                >
                  <span className="kiosk-sensor-tab-num">{sensor.num}</span>
                  <span>{sensor.name}</span>
                </button>
              ))}
            </div>

            <div className="kiosk-sensor-detail-card">
              <div className="kiosk-sensor-detail-head">
                <div>
                  <span className="kiosk-sensor-pop-kicker">
                    Sensor #{activeSensor.num} · {activeSensor.hardware}
                  </span>
                  <h4 className="display h-md" style={{ fontSize: '18px', marginTop: '2px' }}>
                    {activeSensor.name}
                  </h4>
                </div>
                <div className="comp-badges">
                  <span className="badge-accent">{activeSensor.voltage}</span>
                  <span className="badge-neutral">{activeSensor.interfaceLabel}</span>
                </div>
              </div>

              <p className="work-desc" style={{ margin: '10px 0 14px' }}>
                {activeSensor.description}
              </p>

              <div className="kiosk-sensor-pin-row">
                {activeSensor.pins.map((pin) => (
                  <span key={pin} className="kiosk-pin-chip">
                    {pin}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
