import { useCallback, useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { usePrefersReducedMotion } from '../hooks/useReducedMotion'
import { useTheme } from '../theme'

export interface KioskSensor {
  id: string
  num: number
  shortName: string
  name: string
  hardware: string
  interfaceLabel: string
  voltage: string
  pins: string[]
  description: string
  /** 3D position on kioskGroup in meters (base floor at y = 0) */
  pos: [number, number, number]
  /** Camera position when focused on this sensor */
  camPos: [number, number, number]
  /** OrbitControls target when focused on this sensor */
  camTarget: [number, number, number]
}

const DEFAULT_CAM_POS: [number, number, number] = [1.45, 1.38, 3.35]
const DEFAULT_CAM_TARGET: [number, number, number] = [0, 1.05, 0]

export const KIOSK_SENSORS: KioskSensor[] = [
  {
    id: 'height',
    num: 1,
    shortName: 'Height',
    name: 'Height Sensor',
    hardware: 'HC-SR04 Ultrasonic',
    interfaceLabel: 'Digital GPIO + 1k/2k Divider',
    voltage: '5V',
    pins: [
      'VCC → Pin 2/4 (5V)',
      'GND → Pin 6',
      'TRIG → GPIO14 (Pin 8)',
      'ECHO → GPIO15 (Pin 10, via divider)',
    ],
    description:
      'Mounted on the overhead telescopic rod (y = 2.15m) to measure standing height via ultrasonic echo timing with a 1kΩ/2kΩ voltage divider.',
    pos: [0, 2.15, -0.05],
    camPos: [0.68, 2.18, 0.92],
    camTarget: [0, 2.02, -0.06],
  },
  {
    id: 'temperature',
    num: 2,
    shortName: 'Temperature',
    name: 'Temperature Sensor',
    hardware: 'MLX90614 Infrared',
    interfaceLabel: 'Shared I²C-1 (0x5A)',
    voltage: '3.3V',
    pins: ['VCC → Pin 1/17 (3.3V)', 'GND → Pin 9', 'SDA → GPIO2 (Pin 3)', 'SCL → GPIO3 (Pin 5)'],
    description:
      'Contactless infrared thermometer centered on the console cap (y = 1.58m) for rapid forehead body temperature scanning.',
    pos: [0, 1.6, 0.05],
    camPos: [0.42, 1.66, 0.72],
    camTarget: [0, 1.58, 0.0],
  },
  {
    id: 'pulse',
    num: 3,
    shortName: 'Pulse / SpO₂',
    name: 'Pulse / SpO₂ Sensor',
    hardware: 'MAX30102 Optical',
    interfaceLabel: 'Shared I²C-1 (0x57)',
    voltage: '3.3V',
    pins: ['VCC → Pin 1/17 (3.3V)', 'GND → Pin 9', 'SDA → GPIO2 (Pin 3)', 'SCL → GPIO3 (Pin 5)'],
    description:
      'Flush optical fingertip sensor below the bottom-left corner of the touchscreen sharing the 3.3V I²C-1 bus for heart rate and SpO₂.',
    pos: [-0.145, 1.375, 0.068],
    camPos: [-0.36, 1.44, 0.76],
    camTarget: [-0.1, 1.4, 0.04],
  },
  {
    id: 'bp',
    num: 4,
    shortName: 'BP Cuff',
    name: 'BP Cuff & Relay + OCR',
    hardware: 'Relay Module + USB Webcam',
    interfaceLabel: 'GPIO23 + USB-A OpenCV OCR',
    voltage: '5V (Dry Contact)',
    pins: [
      'Relay VCC → Pin 2/4 (5V)',
      'Relay IN → GPIO23 (Pin 16)',
      'COM/NO → BP Start Button',
      'Webcam → USB-A (OCR)',
    ],
    description:
      'Side-mounted arm cuff with coiled tubing, triggered via an isolated dry-contact relay while a USB webcam digitizes readings using OpenCV OCR.',
    pos: [-0.31, 1.15, -0.05],
    camPos: [-1.05, 1.24, 0.85],
    camTarget: [-0.26, 1.12, -0.05],
  },
  {
    id: 'weight',
    num: 5,
    shortName: 'Weight',
    name: 'Weight Scale',
    hardware: 'HX711 + 4-Wire Load Cell',
    interfaceLabel: '2-Wire Serial (DT / SCK)',
    voltage: '5V',
    pins: ['VCC → Pin 2/4 (5V)', 'GND → Pin 6', 'DT → GPIO5 (Pin 29)', 'SCK → GPIO6 (Pin 31)'],
    description:
      'Low-profile standing scale platform with 4-wire bridge load cells and HX711 ADC amplifier for digital weight and automated BMI calculation.',
    pos: [0, 0.11, 0.16],
    camPos: [0.85, 0.52, 1.05],
    camTarget: [0, 0.1, 0.08],
  },
]

function tagSensor(obj: THREE.Object3D, sensorId: string) {
  obj.userData.sensorId = sensorId
  obj.traverse((child) => {
    child.userData.sensorId = sensorId
  })
}

function createTouchscreenTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas')
  c.width = 512
  c.height = 320
  const ctx = c.getContext('2d')
  if (ctx) {
    // Clean white clinical kiosk UI
    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0, 0, 512, 320)

    // Top light clinical header bar
    ctx.fillStyle = '#eff6ff'
    ctx.fillRect(0, 0, 512, 46)
    ctx.fillStyle = '#e2e8f0'
    ctx.fillRect(0, 45, 512, 2)

    ctx.fillStyle = '#0f172a'
    ctx.font = '700 16px sans-serif'
    ctx.fillText('BARANGAY HEALTH KIOSK', 20, 29)
    ctx.fillStyle = '#0284c7'
    ctx.font = '600 12px monospace'
    ctx.fillText('5 SENSORS READY', 368, 28)

    const cards = [
      { label: 'HEIGHT', val: '168 cm', x: 20, y: 64, w: 148, h: 100, color: '#0284c7' },
      { label: 'WEIGHT', val: '62.4 kg', x: 182, y: 64, w: 148, h: 100, color: '#2563eb' },
      { label: 'TEMP', val: '36.6 °C', x: 344, y: 64, w: 148, h: 100, color: '#059669' },
      { label: 'BLOOD PRESSURE', val: '118 / 76 mmHg', x: 20, y: 180, w: 228, h: 112, color: '#0284c7' },
      { label: 'PULSE / SpO2', val: '74 bpm · 99%', x: 264, y: 180, w: 228, h: 112, color: '#e11d48' },
    ]
    cards.forEach((card) => {
      ctx.fillStyle = '#f8fafc'
      ctx.strokeStyle = '#cbd5e1'
      ctx.lineWidth = 1.5
      ctx.beginPath()
      ctx.roundRect(card.x, card.y, card.w, card.h, 10)
      ctx.fill()
      ctx.stroke()

      ctx.fillStyle = '#64748b'
      ctx.font = '600 12px monospace'
      ctx.fillText(card.label, card.x + 14, card.y + 28)

      ctx.fillStyle = card.color
      ctx.font = '700 24px sans-serif'
      ctx.fillText(card.val, card.x + 14, card.y + 68)
    })
  }
  const tex = new THREE.CanvasTexture(c)
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

interface Kiosk3DViewerProps {
  onOpenSchematic: (sensorId?: string) => void
  onExpand3D?: (sensorId?: string) => void
  initialSensorId?: string
  compact?: boolean
  inModal?: boolean
}

export default function Kiosk3DViewer({
  onOpenSchematic,
  onExpand3D,
  initialSensorId,
  compact = false,
  inModal = false,
}: Kiosk3DViewerProps) {
  const stageRef = useRef<HTMLDivElement>(null)
  const reducedMotion = usePrefersReducedMotion()
  const { theme } = useTheme()

  const [selectedSensorId, setSelectedSensorId] = useState<string | null>(
    !compact && initialSensorId ? initialSensorId : null
  )
  const [webglUnavailable, setWebglUnavailable] = useState(false)

  const sceneThemeRef = useRef<{
    scene: THREE.Scene | null
    floorMat: THREE.MeshStandardMaterial | null
    shadowMat: THREE.ShadowMaterial | null
  }>({ scene: null, floorMat: null, shadowMat: null })

  const transitionRef = useRef<{
    active: boolean
    camPos: THREE.Vector3
    target: THREE.Vector3
  }>({
    active: false,
    camPos: new THREE.Vector3(...DEFAULT_CAM_POS),
    target: new THREE.Vector3(...DEFAULT_CAM_TARGET),
  })

  const selectedSensor = KIOSK_SENSORS.find((s) => s.id === selectedSensorId) ?? null

  const focusSensor = useCallback(
    (sensor: KioskSensor) => {
      if (compact && onExpand3D) {
        onExpand3D(sensor.id)
        return
      }
      setSelectedSensorId(sensor.id)
      transitionRef.current.camPos.set(...sensor.camPos)
      transitionRef.current.target.set(...sensor.camTarget)
      transitionRef.current.active = true
    },
    [compact, onExpand3D]
  )

  useEffect(() => {
    if (!compact && initialSensorId) {
      const found = KIOSK_SENSORS.find((s) => s.id === initialSensorId)
      if (found) {
        setSelectedSensorId(found.id)
        transitionRef.current.camPos.set(...found.camPos)
        transitionRef.current.target.set(...found.camTarget)
        transitionRef.current.active = true
      }
    }
  }, [compact, initialSensorId])

  const resetView = useCallback(() => {
    setSelectedSensorId(null)
    transitionRef.current.camPos.set(...DEFAULT_CAM_POS)
    transitionRef.current.target.set(...DEFAULT_CAM_TARGET)
    transitionRef.current.active = true
  }, [])

  useEffect(() => {
    const { scene, floorMat, shadowMat } = sceneThemeRef.current
    const isDark = theme === 'dark'
    if (scene) scene.background = new THREE.Color(isDark ? '#171A20' : '#EFEFED')
    if (floorMat) {
      floorMat.color.set(isDark ? 0x12151a : 0xe3e3de)
      floorMat.needsUpdate = true
    }
    if (shadowMat) {
      shadowMat.opacity = isDark ? 0.36 : 0.2
      shadowMat.needsUpdate = true
    }
  }, [theme])

  useEffect(() => {
    const container = stageRef.current
    if (!container) return

    const width = Math.max(1, container.clientWidth)
    const height = Math.max(1, container.clientHeight)

    const isDarkInit = document.documentElement.classList.contains('dark')
    const scene = new THREE.Scene()
    scene.background = new THREE.Color(isDarkInit ? '#171A20' : '#EFEFED')

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 30)
    camera.position.set(...DEFAULT_CAM_POS)

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' })
    } catch {
      setWebglUnavailable(true)
      return
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setSize(width, height)
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFSoftShadowMap
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.05
    renderer.domElement.className = 'kiosk-3d-canvas'
    renderer.domElement.setAttribute(
      'aria-label',
      'Interactive 3D Smart Barangay Health Monitoring Kiosk. Drag to orbit, scroll to zoom, or select a sensor below.'
    )
    container.insertBefore(renderer.domElement, container.firstChild)

    const hemiLight = new THREE.HemisphereLight(0xffffff, 0xd0d7de, 0.85)
    hemiLight.position.set(0, 4, 0)
    scene.add(hemiLight)

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.2)
    keyLight.position.set(3.2, 4.8, 3.6)
    keyLight.castShadow = true
    keyLight.shadow.mapSize.set(1024, 1024)
    keyLight.shadow.camera.near = 0.5
    keyLight.shadow.camera.far = 12
    keyLight.shadow.camera.left = -2
    keyLight.shadow.camera.right = 2
    keyLight.shadow.camera.top = 3
    keyLight.shadow.camera.bottom = -1
    keyLight.shadow.bias = -0.0005
    keyLight.shadow.radius = 3
    scene.add(keyLight)

    const rimLight = new THREE.DirectionalLight(0xdbeafe, 0.55)
    rimLight.position.set(-3.0, 3.4, -2.8)
    scene.add(rimLight)

    const shadowMat = new THREE.ShadowMaterial({ opacity: isDarkInit ? 0.36 : 0.2 })
    const shadowPlane = new THREE.Mesh(new THREE.CircleGeometry(1.5, 48), shadowMat)
    shadowPlane.rotation.x = -Math.PI / 2
    shadowPlane.position.y = 0.001
    shadowPlane.receiveShadow = true
    scene.add(shadowPlane)

    const floorMat = new THREE.MeshStandardMaterial({
      color: isDarkInit ? 0x12151a : 0xe3e3de,
      roughness: 0.95,
      metalness: 0,
    })
    const floorDisc = new THREE.Mesh(new THREE.CircleGeometry(0.95, 48), floorMat)
    floorDisc.rotation.x = -Math.PI / 2
    floorDisc.receiveShadow = true
    scene.add(floorDisc)

    sceneThemeRef.current = { scene, floorMat, shadowMat }

    const controls = new OrbitControls(camera, renderer.domElement)
    controls.target.set(...DEFAULT_CAM_TARGET)
    controls.enableDamping = true
    controls.dampingFactor = 0.07
    controls.maxPolarAngle = Math.PI / 2 - 0.03
    controls.minPolarAngle = 0.1
    controls.minDistance = 0.65
    controls.maxDistance = 6.5
    controls.update()

    const cancelTween = () => {
      transitionRef.current.active = false
    }
    controls.addEventListener('start', cancelTween)

    const kioskGroup = new THREE.Group()
    scene.add(kioskGroup)

    const matteWhite = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.62, metalness: 0.04 })
    const softWhiteTrim = new THREE.MeshStandardMaterial({ color: 0xe8edf3, roughness: 0.5, metalness: 0.08 })
    const matteBlack = new THREE.MeshStandardMaterial({ color: 0x1a1e24, roughness: 0.46, metalness: 0.18 })
    const darkCharcoal = new THREE.MeshStandardMaterial({ color: 0x2b3038, roughness: 0.5, metalness: 0.2 })
    const screenTex = createTouchscreenTexture()
    const screenGlass = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: screenTex,
      roughness: 0.14,
      metalness: 0.08,
      emissive: new THREE.Color(0xffffff),
      emissiveMap: screenTex,
      emissiveIntensity: 0.35,
    })
    const cuffFabric = new THREE.MeshStandardMaterial({ color: 0x2b3038, roughness: 0.9, metalness: 0.0 })
    const seamMat = new THREE.MeshStandardMaterial({ color: 0xd8e0ea, roughness: 0.75, metalness: 0.04 })
    const sensorGlowCyan = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0ea5e9,
      emissiveIntensity: 0.9,
      roughness: 0.2,
      metalness: 0.2,
    })

    // Base Platform (Weight Scale — matte black platform)
    const baseGroup = new THREE.Group()
    const footGeo = new THREE.CylinderGeometry(0.022, 0.024, 0.02, 16)
    const footOffsets: [number, number][] = [
      [-0.17, -0.22],
      [0.17, -0.22],
      [-0.17, 0.22],
      [0.17, 0.22],
    ]
    footOffsets.forEach(([fx, fz]) => {
      const foot = new THREE.Mesh(footGeo, matteBlack)
      foot.position.set(fx, 0.01, fz + 0.04)
      foot.castShadow = true
      foot.receiveShadow = true
      baseGroup.add(foot)
    })

    const basePlatform = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.08, 0.52), matteBlack)
    basePlatform.position.set(0, 0.06, 0.04)
    basePlatform.castShadow = true
    basePlatform.receiveShadow = true
    baseGroup.add(basePlatform)

    const scaleTrim = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.008, 0.26), darkCharcoal)
    scaleTrim.position.set(0, 0.103, 0.14)
    scaleTrim.receiveShadow = true
    baseGroup.add(scaleTrim)

    const scalePad = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.01, 0.24), matteBlack)
    scalePad.position.set(0, 0.104, 0.14)
    scalePad.receiveShadow = true
    baseGroup.add(scalePad)

    tagSensor(baseGroup, 'weight')
    kioskGroup.add(baseGroup)

    // Main Pedestal Body (all-white enclosure)
    const pedestal = new THREE.Mesh(new THREE.BoxGeometry(0.38, 1.25, 0.28), matteWhite)
    pedestal.position.set(0, 0.725, -0.08)
    pedestal.castShadow = true
    pedestal.receiveShadow = true
    kioskGroup.add(pedestal)

    const railGeo = new THREE.BoxGeometry(0.02, 1.26, 0.29)
    const leftRail = new THREE.Mesh(railGeo, softWhiteTrim)
    leftRail.position.set(-0.2, 0.73, -0.08)
    leftRail.castShadow = true
    leftRail.receiveShadow = true
    kioskGroup.add(leftRail)

    const rightRail = new THREE.Mesh(railGeo, softWhiteTrim)
    rightRail.position.set(0.2, 0.73, -0.08)
    rightRail.castShadow = true
    rightRail.receiveShadow = true
    kioskGroup.add(rightRail)

    const seamLine = new THREE.Mesh(new THREE.BoxGeometry(0.004, 1.23, 0.004), seamMat)
    seamLine.position.set(0, 0.725, 0.061)
    kioskGroup.add(seamLine)

    // Upper Console & Significantly Slanted White Touchscreen (~34 degrees)
    const consoleGroup = new THREE.Group()
    const consoleBack = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.24, 0.18), matteWhite)
    consoleBack.position.set(0, 1.46, -0.13)
    consoleBack.castShadow = true
    consoleBack.receiveShadow = true
    consoleGroup.add(consoleBack)

    // Lower deck shelf supporting the slanted touchscreen wedge
    const consoleDeck = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.04, 0.28), matteWhite)
    consoleDeck.position.set(0, 1.36, -0.05)
    consoleDeck.castShadow = true
    consoleDeck.receiveShadow = true
    consoleGroup.add(consoleDeck)

    const angledFace = new THREE.Group()
    angledFace.position.set(0, 1.47, 0.02)
    angledFace.rotation.x = (-34 * Math.PI) / 180

    const facePlate = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.28, 0.028), matteWhite)
    facePlate.castShadow = true
    facePlate.receiveShadow = true
    angledFace.add(facePlate)

    // Black screen border framing the white touchscreen
    const bezel = new THREE.Mesh(new THREE.BoxGeometry(0.324, 0.204, 0.015), matteBlack)
    bezel.position.set(0, 0.014, 0.014)
    angledFace.add(bezel)

    const screenMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.296, 0.176), screenGlass)
    screenMesh.position.set(0, 0.014, 0.023)
    angledFace.add(screenMesh)

    // Pulse / SpO2 Sensor (black recessed hole)
    const pulseGroup = new THREE.Group()
    pulseGroup.position.set(-0.145, -0.105, 0.018)
    const pulseHousing = new THREE.Mesh(new THREE.CylinderGeometry(0.019, 0.019, 0.012, 24), matteBlack)
    pulseHousing.rotation.x = Math.PI / 2
    pulseGroup.add(pulseHousing)

    const pulseRing = new THREE.Mesh(new THREE.TorusGeometry(0.011, 0.0022, 12, 24), sensorGlowCyan)
    pulseRing.position.z = 0.0065
    pulseGroup.add(pulseRing)

    tagSensor(pulseGroup, 'pulse')
    angledFace.add(pulseGroup)

    consoleGroup.add(angledFace)
    kioskGroup.add(consoleGroup)

    // Temperature Sensor Housing (matte black)
    const tempGroup = new THREE.Group()
    tempGroup.position.set(0, 1.598, -0.09)
    const tempBox = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.035, 0.06), matteBlack)
    tempBox.castShadow = true
    tempBox.receiveShadow = true
    tempGroup.add(tempBox)

    const tempFace = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.025, 0.004), darkCharcoal)
    tempFace.position.set(0, 0, 0.031)
    tempGroup.add(tempFace)

    const tempLens = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.006, 20), sensorGlowCyan)
    tempLens.rotation.x = Math.PI / 2
    tempLens.position.set(0, 0, 0.033)
    tempGroup.add(tempLens)

    tagSensor(tempGroup, 'temperature')
    kioskGroup.add(tempGroup)

    // Ultrasonic Height Sensor Rod (matte black pole, cross-bracket & head)
    const heightGroup = new THREE.Group()
    const rodHeight = 0.56
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, rodHeight, 20), matteBlack)
    rod.position.set(0, 1.59 + rodHeight / 2, -0.12)
    rod.castShadow = true
    heightGroup.add(rod)

    const crossBracket = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.008, 0.02), matteBlack)
    crossBracket.position.set(0, 1.68, -0.12)
    crossBracket.castShadow = true
    heightGroup.add(crossBracket)

    const headBase = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.016, 0.055, 24), matteBlack)
    headBase.position.set(0, 2.14, -0.12)
    headBase.castShadow = true
    heightGroup.add(headBase)

    const ultrasonicPod = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.028, 0.11), matteBlack)
    ultrasonicPod.position.set(0, 2.155, -0.06)
    ultrasonicPod.castShadow = true
    heightGroup.add(ultrasonicPod)

    const transGeo = new THREE.CylinderGeometry(0.009, 0.009, 0.006, 16)
    const transL = new THREE.Mesh(transGeo, sensorGlowCyan)
    transL.position.set(-0.015, 2.139, -0.035)
    heightGroup.add(transL)
    const transR = new THREE.Mesh(transGeo, sensorGlowCyan)
    transR.position.set(0.015, 2.139, -0.035)
    heightGroup.add(transR)

    tagSensor(heightGroup, 'height')
    kioskGroup.add(heightGroup)

    // BP Cuff & Coiled Tubing
    const bpGroup = new THREE.Group()
    const cuffBracket = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.035, 0.045), softWhiteTrim)
    cuffBracket.position.set(-0.23, 1.19, -0.05)
    cuffBracket.castShadow = true
    bpGroup.add(cuffBracket)

    const cuffMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.052, 0.13, 28, 1, false), cuffFabric)
    cuffMesh.position.set(-0.3, 1.15, -0.04)
    cuffMesh.rotation.z = 0.22
    cuffMesh.castShadow = true
    cuffMesh.receiveShadow = true
    bpGroup.add(cuffMesh)

    const cuffStrap = new THREE.Mesh(new THREE.CylinderGeometry(0.057, 0.057, 0.025, 28), darkCharcoal)
    cuffStrap.position.set(-0.3, 1.15, -0.04)
    cuffStrap.rotation.z = 0.22
    bpGroup.add(cuffStrap)

    const tubeCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.31, 1.09, -0.04),
      new THREE.Vector3(-0.32, 0.94, -0.02),
      new THREE.Vector3(-0.26, 0.88, -0.04),
      new THREE.Vector3(-0.22, 0.98, -0.06),
      new THREE.Vector3(-0.21, 1.25, -0.07),
    ])
    const tubeMesh = new THREE.Mesh(new THREE.TubeGeometry(tubeCurve, 32, 0.006, 10, false), darkCharcoal)
    tubeMesh.castShadow = true
    bpGroup.add(tubeMesh)

    const portMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.02, 16), softWhiteTrim)
    portMesh.rotation.z = Math.PI / 2
    portMesh.position.set(-0.21, 1.25, -0.07)
    bpGroup.add(portMesh)

    tagSensor(bpGroup, 'bp')
    kioskGroup.add(bpGroup)

    // Raycasting on click/tap directly on 3D sensor meshes
    const raycaster = new THREE.Raycaster()
    const pointer = new THREE.Vector2()
    let downPos = { x: 0, y: 0 }

    const onPointerDown = (e: PointerEvent) => {
      downPos = { x: e.clientX, y: e.clientY }
    }

    const onPointerUp = (e: PointerEvent) => {
      const dist = Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y)
      if (dist > 6) return

      const rect = renderer.domElement.getBoundingClientRect()
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1
      raycaster.setFromCamera(pointer, camera)

      const hits = raycaster.intersectObjects(kioskGroup.children, true)
      const hitWithSensor = hits.find((h) => h.object.userData?.sensorId)
      if (hitWithSensor) {
        const sId = hitWithSensor.object.userData.sensorId as string
        const found = KIOSK_SENSORS.find((s) => s.id === sId)
        if (found) focusSensor(found)
      }
    }

    renderer.domElement.addEventListener('pointerdown', onPointerDown)
    renderer.domElement.addEventListener('pointerup', onPointerUp)

    const handleResize = () => {
      if (!container) return
      const nextW = Math.max(1, container.clientWidth)
      const nextH = Math.max(1, container.clientHeight)
      camera.aspect = nextW / nextH
      camera.updateProjectionMatrix()
      renderer.setSize(nextW, nextH)
    }

    const ro = new ResizeObserver(handleResize)
    ro.observe(container)
    window.addEventListener('resize', handleResize)

    let rafId = 0
    const animate = () => {
      rafId = requestAnimationFrame(animate)

      if (transitionRef.current.active) {
        const alpha = reducedMotion ? 1 : 0.1
        camera.position.lerp(transitionRef.current.camPos, alpha)
        controls.target.lerp(transitionRef.current.target, alpha)
        if (
          camera.position.distanceTo(transitionRef.current.camPos) < 0.015 &&
          controls.target.distanceTo(transitionRef.current.target) < 0.015
        ) {
          transitionRef.current.active = false
        }
      }

      controls.update()
      renderer.render(scene, camera)
    }

    animate()

    return () => {
      cancelAnimationFrame(rafId)
      ro.disconnect()
      window.removeEventListener('resize', handleResize)
      controls.removeEventListener('start', cancelTween)
      renderer.domElement.removeEventListener('pointerdown', onPointerDown)
      renderer.domElement.removeEventListener('pointerup', onPointerUp)
      controls.dispose()
      screenTex.dispose()
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose()
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose())
          else obj.material.dispose()
        }
      })
      renderer.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [focusSensor, reducedMotion])

  if (inModal) {
    const activeSensor = selectedSensor ?? KIOSK_SENSORS[0]
    return (
      <div className="kiosk-modal-workspace">
        <div className="kiosk-modal-stage-wrap">
          <div ref={stageRef} className="kiosk-3d-stage is-modal">
            {webglUnavailable && (
              <img
                src="/assets/capstone/kiosk-parameters.jpg"
                alt="Smart Barangay Health Monitoring Kiosk parameters diagram"
                style={{ width: '100%', height: '100%', objectFit: 'contain', padding: '16px', background: '#FFFFFF' }}
              />
            )}
          </div>
          <div className="kiosk-stage-hud">
            <span className="kiosk-stage-hud-hint">Drag to orbit, scroll to zoom</span>
            <button type="button" className="kiosk-3d-ctrl" onClick={resetView}>
              Reset View
            </button>
          </div>
        </div>

        <aside className="kiosk-inspector-panel" aria-label="Kiosk sensor inspector">
          <div className="kiosk-inspector-head">
            <span className="kiosk-inspector-kicker">5 Integrated Sensors</span>
            <p className="kiosk-inspector-sub">Select a sensor to focus the 3D model and view GPIO pins.</p>
          </div>

          <div className="kiosk-inspector-list" role="tablist" aria-label="Select kiosk sensor">
            {KIOSK_SENSORS.map((sensor) => {
              const isActive = selectedSensorId === sensor.id
              return (
                <button
                  key={sensor.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`kiosk-inspector-item${isActive ? ' active' : ''}`}
                  onClick={() => (isActive ? resetView() : focusSensor(sensor))}
                >
                  <span className="kiosk-inspector-num">{sensor.num}</span>
                  <span className="kiosk-inspector-text">
                    <strong>{sensor.shortName}</strong>
                    <span>{sensor.hardware}</span>
                  </span>
                </button>
              )
            })}
          </div>

          <div className="kiosk-inspector-detail">
            <div className="kiosk-inspector-detail-top">
              <span className="kiosk-sensor-pop-kicker">
                {activeSensor.voltage} · {activeSensor.interfaceLabel}
              </span>
              <h4>{activeSensor.name}</h4>
            </div>
            <p className="kiosk-sensor-pop-desc">{activeSensor.description}</p>
            <div className="kiosk-sensor-pin-row">
              {activeSensor.pins.map((pin) => (
                <span key={pin} className="kiosk-pin-chip">
                  {pin}
                </span>
              ))}
            </div>
            <button
              type="button"
              className="kiosk-pop-schematic-link"
              style={{ marginTop: '10px' }}
              onClick={() => onOpenSchematic(activeSensor.id)}
            >
              View full GPIO schematic
            </button>
          </div>
        </aside>
      </div>
    )
  }

  return (
    <div className={`kiosk-3d-shell${compact ? ' is-compact' : ''}`}>
      <div className="kiosk-3d-topbar">
        <div className="kiosk-3d-badge-row">
          <span className="kiosk-3d-pill">3D Model</span>
          <span className="kiosk-3d-drag-hint">
            {compact ? 'Drag to rotate, click a sensor' : 'Drag to orbit, scroll to zoom'}
          </span>
        </div>

        <div className="kiosk-3d-controls">
          <button type="button" className="kiosk-3d-ctrl" onClick={resetView}>
            Reset
          </button>
          {compact && onExpand3D ? (
            <button
              type="button"
              className="kiosk-3d-ctrl"
              onClick={() => onExpand3D()}
              aria-label="Expand 3D model"
            >
              Expand ↗
            </button>
          ) : (
            <button
              type="button"
              className="kiosk-3d-ctrl is-accent"
              onClick={() => onOpenSchematic(selectedSensor?.id)}
            >
              See Schematic
            </button>
          )}
        </div>
      </div>

      <div className={`kiosk-3d-main${compact ? ' is-solo' : ''}`}>
        <div ref={stageRef} className="kiosk-3d-stage">
          {webglUnavailable && (
            <img
              src="/assets/capstone/kiosk-parameters.jpg"
              alt="Smart Barangay Health Monitoring Kiosk parameters diagram"
              style={{ width: '100%', height: '100%', objectFit: 'contain', padding: '16px', background: '#FFFFFF' }}
            />
          )}
        </div>

        {!compact && (
          <div className="kiosk-sensor-sidebar" role="tablist" aria-label="Focus kiosk parameters and sensors">
            <span className="kiosk-sidebar-label">Parameters</span>
            {KIOSK_SENSORS.map((sensor) => {
              const isActive = selectedSensorId === sensor.id
              return (
                <button
                  key={sensor.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`kiosk-sensor-bar-btn${isActive ? ' active' : ''}`}
                  onClick={() => (isActive ? resetView() : focusSensor(sensor))}
                >
                  {sensor.shortName}
                </button>
              )
            })}
          </div>
        )}
      </div>

      {!compact && selectedSensor && (
        <div className="kiosk-sensor-dock" role="region" aria-label={selectedSensor.name}>
          <div className="kiosk-sensor-pop-head">
            <div>
              <span className="kiosk-sensor-pop-kicker">
                {selectedSensor.voltage} · {selectedSensor.interfaceLabel}
              </span>
              <h4>
                {selectedSensor.name} — {selectedSensor.hardware}
              </h4>
            </div>
            <button
              type="button"
              className="kiosk-sensor-pop-close"
              onClick={resetView}
              aria-label="Close sensor details and reset view"
            >
              ×
            </button>
          </div>

          <p className="kiosk-sensor-pop-desc">{selectedSensor.description}</p>

          <div className="kiosk-sensor-pin-row">
            {selectedSensor.pins.map((pin) => (
              <span key={pin} className="kiosk-pin-chip">
                {pin}
              </span>
            ))}
          </div>

          <div className="kiosk-pop-actions">
            <button
              type="button"
              className="kiosk-pop-schematic-link"
              onClick={() => onOpenSchematic(selectedSensor.id)}
            >
              Open wiring schematic
            </button>
            <button type="button" className="kiosk-pop-reset-link" onClick={resetView}>
              Reset View
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
