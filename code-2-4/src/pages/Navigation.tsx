"use client"

import type React from "react"
import { useEffect, useRef, useState, useMemo, useCallback } from "react"
import nodesData from "../sample/nodes.json"
import mapImage from "../assets/new_map.png"
import BlinkingDot from "../components/BlinkingDot"
import { NODE_COORDS } from "../sample/coordinates"
import { getFinalPath } from "../navigation/NavigationEngine"
import { getNodeByName } from "../navigation/MapData"

interface Node {
  id: number
  name: string
}
type PctCoord = { top: string; left: string }
type CoordMap = Record<string, PctCoord>

const STORAGE_KEY = "nodeCoords:v1"

const Navigation: React.FC = () => {
  const [nodes, setNodes] = useState<Node[]>([])
  const [current, setCurrent] = useState("")
  const [destination, setDestination] = useState("")
  const [message, setMessage] = useState("")
  const [calibrate, setCalibrate] = useState(false)
  const [nodeToSet, setNodeToSet] = useState<string>("")
  const [coords, setCoords] = useState<CoordMap>({})
  const [pathPixels, setPathPixels] = useState<Array<{ x: number; y: number }>>([])
  const imgRef = useRef<HTMLImageElement | null>(null)
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  // Load nodes + coords
  useEffect(() => {
    const sorted = [...nodesData].sort((a, b) => a.name.localeCompare(b.name))
    setNodes(sorted)

    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) {
      const savedCoords = JSON.parse(saved)
      setCoords({ ...NODE_COORDS, ...savedCoords })
    } else {
      setCoords(NODE_COORDS)
    }
  }, [])

  // Save new calibration to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(coords))
  }, [coords])

  const unsetNodes = useMemo(() => nodes.filter((n) => !coords[n.name]), [nodes, coords])

  const availableForCurrent = useMemo(() => nodes.filter((n) => n.name !== destination), [nodes, destination])

  const availableForDestination = useMemo(() => nodes.filter((n) => n.name !== current), [nodes, current])

  // Calculate and draw path
  useEffect(() => {
    if (!current || !destination || current === destination) {
      setPathPixels([])
      return
    }

    // Get normalized node names
    const startNode = getNodeByName(current)
    const endNode = getNodeByName(destination)

    if (!startNode || !endNode) {
      setMessage(`Error: Could not find nodes "${current}" or "${destination}" in navigation system.`)
      setPathPixels([])
      return
    }

    // Get path using navigation engine
    const path = getFinalPath(current, destination)

    if (path.length === 0) {
      setMessage(`No path found from ${current} to ${destination}.`)
      setPathPixels([])
      return
    }

    setPathPixels(path)
    setMessage(`Route calculated: ${path.length} points from ${current} to ${destination}.`)
  }, [current, destination])

  // Draw path on canvas
  useEffect(() => {
    if (!canvasRef.current || !imgRef.current || pathPixels.length === 0) {
      if (canvasRef.current) {
        const ctx = canvasRef.current.getContext("2d")
        if (ctx) {
          ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height)
        }
      }
      return
    }

    const drawPath = () => {
      if (!canvasRef.current || !imgRef.current) return

      const canvas = canvasRef.current
      const img = imgRef.current
      const ctx = canvas.getContext("2d")

      if (!ctx) return

      // Set canvas size to match image
      const rect = img.getBoundingClientRect()
      const dpr = window.devicePixelRatio || 1
      canvas.width = rect.width * dpr
      canvas.height = rect.height * dpr
      canvas.style.width = `${rect.width}px`
      canvas.style.height = `${rect.height}px`
      ctx.scale(dpr, dpr)

      // Clear canvas
      ctx.clearRect(0, 0, rect.width, rect.height)

      // Scale coordinates from Java system (0-100) to canvas pixels
      // The Java coordinates are in a 0-100 range, scale to actual canvas size
      const scaleX = rect.width / 100
      const scaleY = rect.height / 100

      // Draw path
      ctx.strokeStyle = "#3b82f6" // Blue color
      ctx.lineWidth = 3
      ctx.lineCap = "round"
      ctx.lineJoin = "round"
      ctx.shadowColor = "rgba(59, 130, 246, 0.5)"
      ctx.shadowBlur = 4

      ctx.beginPath()
      for (let i = 0; i < pathPixels.length; i++) {
        const point = pathPixels[i]
        const x = point.x * scaleX
        const y = point.y * scaleY

        if (i === 0) {
          ctx.moveTo(x, y)
        } else {
          ctx.lineTo(x, y)
        }
      }
      ctx.stroke()
    }

    // Draw immediately
    drawPath()

    // Redraw on window resize
    const handleResize = () => {
      drawPath()
    }

    // Redraw when image loads
    const img = imgRef.current
    img.addEventListener("load", drawPath)
    window.addEventListener("resize", handleResize)

    return () => {
      img.removeEventListener("load", drawPath)
      window.removeEventListener("resize", handleResize)
    }
  }, [pathPixels])

  // Show path handler (now just triggers the useEffect)
  const handleShowPath = useCallback(() => {
    if (!current || !destination) {
      setMessage("Please select both a current position and destination.")
      return
    }
    if (current === destination) {
      setMessage("Please select different current position and destination.")
      return
    }
    // Path calculation happens automatically via useEffect
  }, [current, destination])

  // Handle map click - either calibration or node selection
  const handlePick = useCallback(
    (e: React.MouseEvent<HTMLImageElement>) => {
      if (!imgRef.current) return

      if (calibrate && nodeToSet) {
        // Calibration mode
        const rect = imgRef.current.getBoundingClientRect()
        const xPct = ((e.clientX - rect.left) / rect.width) * 100
        const yPct = ((e.clientY - rect.top) / rect.height) * 100
        const coord: PctCoord = {
          top: `${yPct.toFixed(2)}%`,
          left: `${xPct.toFixed(2)}%`,
        }
        setCoords((prev) => ({ ...prev, [nodeToSet]: coord }))
        setMessage(`Saved: ${nodeToSet} → top: ${coord.top}, left: ${coord.left}`)
        return
      }

      // Click-to-select mode: find nearest node
      if (!calibrate) {
        const rect = imgRef.current.getBoundingClientRect()
        const clickX = ((e.clientX - rect.left) / rect.width) * 100
        const clickY = ((e.clientY - rect.top) / rect.height) * 100

        // Find nearest node based on visual coordinates
        let nearestNode: string | null = null
        let minDist = Infinity

        for (const [nodeName, coord] of Object.entries(coords)) {
          const nodeX = parseFloat(coord.left)
          const nodeY = parseFloat(coord.top)
          const dist = Math.sqrt(Math.pow(clickX - nodeX, 2) + Math.pow(clickY - nodeY, 2))

          if (dist < minDist && dist < 5) {
            // Within 5% distance
            minDist = dist
            nearestNode = nodeName
          }
        }

        if (nearestNode) {
          // Toggle selection: if clicked node is current, clear; if destination, clear; otherwise set as current or destination
          if (current === nearestNode) {
            setCurrent("")
          } else if (destination === nearestNode) {
            setDestination("")
          } else if (!current) {
            setCurrent(nearestNode)
          } else if (!destination) {
            setDestination(nearestNode)
          } else {
            // Both selected, replace current
            setCurrent(nearestNode)
          }
        }
      }
    },
    [calibrate, nodeToSet, coords, current, destination],
  )

  const cur = current ? coords[current] : undefined
  const dest = destination ? coords[destination] : undefined

  return (
    <div className="min-h-screen bg-gradient-to-b from-[var(--color-bg-light)] to-[var(--color-bg-light-secondary)] dark:from-[var(--color-dark-bg)] dark:to-[var(--color-dark-bg-secondary)]">
      <div className="max-w-6xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-2">Navigation</h2>
          <p className="text-text-muted dark:text-dark-text-muted">
            Select your starting point and destination to view the route
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Controls Panel */}
          <div className="lg:col-span-1 space-y-6">
            {/* Route Selection Card */}
            <div className="bg-white dark:bg-[var(--color-dark-bg-secondary)] rounded-lg shadow-sm border border-[var(--color-border-light)] dark:border-[var(--color-dark-border)] p-6 space-y-4">
              <h3 className="font-semibold text-slate-900 dark:text-white">Route</h3>

              {/* Current Position */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Current Position</label>
                <select
                  value={current}
                  onChange={(e) => setCurrent(e.target.value)}
                  className="w-full px-4 py-2 border border-[var(--color-border-light)] dark:border-[var(--color-dark-border)] rounded-lg bg-white dark:bg-[var(--color-dark-bg-tertiary)] text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                >
                  <option value="">Select station...</option>
                  {availableForCurrent.map((n) => (
                    <option key={n.id} value={n.name}>
                      {n.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Destination */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Destination</label>
                <select
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  className="w-full px-4 py-2 border border-[var(--color-border-light)] dark:border-[var(--color-dark-border)] rounded-lg bg-white dark:bg-[var(--color-dark-bg-tertiary)] text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                >
                  <option value="">Select station...</option>
                  {availableForDestination.map((n) => (
                    <option key={n.id} value={n.name}>
                      {n.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Show Path Button */}
              <button
                onClick={handleShowPath}
                className="w-full px-4 py-3 bg-gradient-to-r from-primary to-blue-600 text-white font-semibold rounded-lg hover:from-primary-hover hover:to-blue-700 transition-all duration-200 shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={!current || !destination}
              >
                Show Route
              </button>
            </div>

            {/* Calibration Card */}
            <div className="bg-white dark:bg-[var(--color-dark-bg-secondary)] rounded-lg shadow-sm border border-[var(--color-border-light)] dark:border-[var(--color-dark-border)] p-6 space-y-4">
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="calibrate"
                  checked={calibrate}
                  onChange={(e) => setCalibrate(e.target.checked)}
                  className="w-4 h-4 text-primary bg-white border-[var(--color-border-light)] rounded focus:ring-2 focus:ring-primary cursor-pointer"
                />
                <label htmlFor="calibrate" className="font-semibold text-slate-900 dark:text-white cursor-pointer">
                  Calibration Mode
                </label>
              </div>

              {calibrate && (
                <div className="space-y-3 pt-3 border-t border-[var(--color-border-light)] dark:border-[var(--color-dark-border)]">
                  <p className="text-sm text-text-muted dark:text-dark-text-muted">
                    Select a station to calibrate and click its location on the map
                  </p>
                  <select
                    value={nodeToSet}
                    onChange={(e) => setNodeToSet(e.target.value)}
                    className="w-full px-4 py-2 border border-[var(--color-border-light)] dark:border-[var(--color-dark-border)] rounded-lg bg-white dark:bg-[var(--color-dark-bg-tertiary)] text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  >
                    <option value="">Choose station...</option>
                    {nodes.map((n) => (
                      <option key={n.id} value={n.name}>
                        {n.name}
                      </option>
                    ))}
                  </select>

                  {unsetNodes.length > 0 && (
                    <div className="p-3 bg-warning/10 rounded-lg">
                      <p className="text-xs font-medium text-warning dark:text-warning mb-2">
                        Uncalibrated Stations: {unsetNodes.length}
                      </p>
                      <div className="flex flex-wrap gap-1">
                        {unsetNodes.slice(0, 3).map((n) => (
                          <span key={n.id} className="px-2 py-1 text-xs bg-warning/20 text-warning rounded">
                            {n.name}
                          </span>
                        ))}
                        {unsetNodes.length > 3 && (
                          <span className="px-2 py-1 text-xs bg-warning/20 text-warning rounded">
                            +{unsetNodes.length - 3}
                          </span>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Map Display */}
          <div className="lg:col-span-2 space-y-6">
            {/* Map Container */}
            <div className="bg-white dark:bg-[var(--color-dark-bg-secondary)] rounded-lg shadow-md border border-[var(--color-border-light)] dark:border-[var(--color-dark-border)] overflow-hidden">
              <div className="relative w-full bg-gray-100 dark:bg-[var(--color-dark-bg-tertiary)]">
                <img
                  ref={imgRef}
                  src={mapImage || "/placeholder.svg"}
                  alt="A-Train Network Map"
                  className="block w-full h-auto select-none"
                  draggable={false}
                  onClick={handlePick}
                />
                {/* Canvas overlay for path drawing */}
                <canvas
                  ref={canvasRef}
                  className="absolute inset-0 pointer-events-none"
                  style={{ width: "100%", height: "100%" }}
                />
                {/* Node markers */}
                <div className="pointer-events-none absolute inset-0">
                  {cur && <BlinkingDot top={cur.top} left={cur.left} color="green" />}
                  {dest && <BlinkingDot top={dest.top} left={dest.left} color="red" />}
                </div>
                {/* Click hint */}
                {!calibrate && (
                  <div className="absolute bottom-2 left-2 bg-black/70 text-white text-xs px-2 py-1 rounded pointer-events-none">
                    Click on nodes to select start/destination
                  </div>
                )}
              </div>
            </div>

            {/* Message Display */}
            {message && (
              <div
                className={`p-4 rounded-lg border ${
                  message.includes("Route set")
                    ? "bg-success/10 border-success text-success"
                    : message.includes("Saved")
                      ? "bg-info/10 border-info text-info"
                      : "bg-warning/10 border-warning text-warning"
                }`}
              >
                <div className="flex items-start gap-3">
                  <svg className="w-5 h-5 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <p className="text-sm">{message}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Navigation
