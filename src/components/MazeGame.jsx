import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Trophy, Sparkles, RotateCcw, Brain } from 'lucide-react'
import { gsap } from 'gsap'

export default function MazeGame() {
  const [maze, setMaze] = useState(null)
  const [solved, setSolved] = useState(false)
  const [position, setPosition] = useState({ x: 10, y: 10 })
  const [isDragging, setIsDragging] = useState(false)
  const mazeRef = useRef(null)
  const cellSize = 20
  const mazeSize = 15

  useEffect(() => {
    generateMaze()
  }, [])

  const generateMaze = () => {
    const grid = Array(mazeSize).fill(null).map(() => 
      Array(mazeSize).fill(1)
    )
    
    const visited = Array(mazeSize).fill(null).map(() => 
      Array(mazeSize).fill(false)
    )

    const directions = [
      { dx: 0, dy: -1 },
      { dx: 1, dy: 0 },
      { dx: 0, dy: 1 },
      { dx: -1, dy: 0 }
    ]

    const carve = (cx, cy) => {
      grid[cy][cx] = 0
      visited[cy][cx] = true

      const shuffled = [...directions].sort(() => Math.random() - 0.5)

      for (const dir of shuffled) {
        const nx = cx + dir.dx * 2
        const ny = cy + dir.dy * 2

        if (nx >= 0 && nx < mazeSize && ny >= 0 && ny < mazeSize && !visited[ny][nx]) {
          grid[cy + dir.dy][cx + dir.dx] = 0
          carve(nx, ny)
        }
      }
    }

    carve(0, 0)
    grid[0][0] = 0
    grid[mazeSize - 1][mazeSize - 1] = 0

    setMaze(grid)
    setPosition({ x: 10, y: 10 })
    setSolved(false)
  }

  const handleMouseMove = (e) => {
    if (!isDragging || !mazeRef.current || !maze) return

    const rect = mazeRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    const cellX = Math.floor(x / cellSize)
    const cellY = Math.floor(y / cellSize)

    if (cellX >= 0 && cellX < mazeSize && cellY >= 0 && cellY < mazeSize) {
      if (maze[cellY][cellX] === 0) {
        const newX = cellX * cellSize + cellSize / 2
        const newY = cellY * cellSize + cellSize / 2
        setPosition({ x: newX, y: newY })

        if (cellX === mazeSize - 1 && cellY === mazeSize - 1 && !solved) {
          setSolved(true)
          gsap.to('.maze-success', {
            scale: [0, 1.2, 1],
            rotation: 360,
            duration: 0.8,
            ease: 'back.out'
          })
        }
      }
    }
  }

  if (!maze) return null

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass rounded-3xl p-8 relative overflow-hidden"
    >
      <div className="flex justify-between items-center mb-6">
        <div>
          <h3 className="text-2xl font-bold text-white mb-2 flex items-center space-x-2">
            <Brain className="h-6 w-6 text-primary-400" />
            <span>Logic Challenge</span>
          </h3>
          <p className="text-gray-400">Drag the dot through the maze to reach the end!</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.1, rotate: 180 }}
          whileTap={{ scale: 0.9 }}
          onClick={generateMaze}
          className="px-4 py-2 bg-primary-500/20 hover:bg-primary-500/30 text-primary-400 rounded-lg border border-primary-500/30 transition-all flex items-center space-x-2"
        >
          <RotateCcw className="h-4 w-4" />
          <span>New Maze</span>
        </motion.button>
      </div>

      <div 
        ref={mazeRef}
        className="relative cursor-crosshair"
        onMouseDown={() => setIsDragging(true)}
        onMouseMove={handleMouseMove}
        onMouseUp={() => setIsDragging(false)}
        onMouseLeave={() => setIsDragging(false)}
      >
        <svg
          width={mazeSize * cellSize}
          height={mazeSize * cellSize}
          className="border-2 border-white/20 rounded-lg"
        >
          {/* Draw maze walls */}
          {maze.map((row, y) =>
            row.map((cell, x) => (
              cell === 1 && (
                <rect
                  key={`${x}-${y}`}
                  x={x * cellSize}
                  y={y * cellSize}
                  width={cellSize}
                  height={cellSize}
                  fill="#1f2937"
                  className="maze-wall"
                />
              )
            ))
          )}

          {/* Start point */}
          <motion.circle
            cx={cellSize / 2}
            cy={cellSize / 2}
            r={cellSize / 3}
            fill="#10b981"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
          />

          {/* End point */}
          <motion.circle
            cx={(mazeSize - 1) * cellSize + cellSize / 2}
            cy={(mazeSize - 1) * cellSize + cellSize / 2}
            r={cellSize / 3}
            fill={solved ? "#10b981" : "#ef4444"}
            animate={solved ? {} : {
              scale: [1, 1.2, 1],
              opacity: [1, 0.7, 1]
            }}
            transition={{ duration: 1, repeat: Infinity }}
          />

          {/* Draggable dot */}
          <motion.circle
            cx={position.x}
            cy={position.y}
            r={cellSize / 2.5}
            fill="#0ea5e9"
            animate={{
              scale: solved ? [1, 1.5, 1] : 1,
            }}
            transition={{ duration: 0.5 }}
            className="cursor-grab active:cursor-grabbing"
            style={{
              filter: 'drop-shadow(0 0 8px rgba(14, 165, 233, 0.8))',
              pointerEvents: 'none'
            }}
          />
        </svg>

        {/* Success overlay */}
        {solved && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="maze-success absolute inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm rounded-lg"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="text-center"
            >
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                className="inline-block mb-4"
              >
                <Trophy className="h-16 w-16 text-yellow-400" />
              </motion.div>
              <h4 className="text-3xl font-bold text-white mb-2">Maze Solved!</h4>
              <p className="text-gray-300">Excellent logical thinking!</p>
            </motion.div>
          </motion.div>
        )}
      </div>

      <div className="mt-4 flex items-center justify-center space-x-4 text-sm text-gray-400">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
          <span>Start</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 rounded-full bg-red-500 animate-pulse"></div>
          <span>End</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 rounded-full bg-primary-500 animate-pulse"></div>
          <span>Your Path</span>
        </div>
      </div>
    </motion.div>
  )
}
