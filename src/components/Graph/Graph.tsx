import { useState } from 'react'
import editIcon from '../../assets/icons/edit.svg'
import './Graph.css'

function Graph() {
  const [progress, setProgress] = useState(60)
  const [isEditing, setIsEditing] = useState(false)

  const remaining = 100 - progress

  return (
    <section className="graph-card">

      <div className="graph-heading">
        <h2>Graph</h2>

        <button
          className="graph-edit"
          onClick={() => setIsEditing(!isEditing)}
          aria-label="Edit progress"
          aria-expanded={isEditing}
        >
          <img src={editIcon} alt="" />
        </button>
      </div>

      <div
        className="progress-circle"
        style={{
          background: `conic-gradient(
            from 90deg,
            #63E191 0% ${progress}%,
            #FF3131 ${progress}% ${progress + remaining * 0.25}%,
            #FFAF02 ${progress + remaining * 0.25}% ${progress + remaining * 0.5}%,
            #051DFA ${progress + remaining * 0.5}% 100%
          )`
        }}
      >
        <div className="circle-center">
          <span>{progress}%</span>
          <p>Total Progress</p>
        </div>
      </div>

      {isEditing && (
        <div className="graph-editor">
          <input
            type="range"
            min="0"
            max="100"
            value={progress}
            aria-label="Total progress"
            onChange={(e) => setProgress(Number(e.target.value))}
          />
        </div>
      )}

    </section>
  )
}

export default Graph