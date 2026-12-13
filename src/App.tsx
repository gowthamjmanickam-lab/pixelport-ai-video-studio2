import { useState } from 'react'

export default function App() {
  const [activeTab, setActiveTab] = useState('Dashboard')
  const [projectName, setProjectName] = useState('Untitled Project')

  const tabs = [
    'Dashboard',
    'AI Director',
    'Scene Studio',
    'Media Library',
    'Rendering',
    'Publishing'
  ]

  return (
    <div className="app">

      <aside className="sidebar">
        <div className="brand">
          <span className="brand-icon">✦</span>
          PIXELPORT
          <small>AI VIDEO STUDIO</small>
        </div>

        <div className="nav-label">WORKSPACE</div>

        {tabs.map(tab => (
          <button
            key={tab}
            className={activeTab === tab ? 'nav active' : 'nav'}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}

        <div className="sidebar-bottom">
          <span>PIXELPORT STUDIO</span>
          <small>Version 1.0 · Development</small>
        </div>
      </aside>

      <main className="main">

        <header className="topbar">
          <div>
            <span className="breadcrumb">WORKSPACE /</span>
            <strong>{activeTab}</strong>
          </div>
          <div className="profile">P</div>
        </header>

        <section className="content">

          <div className="welcome">
            <div>
              <span className="eyebrow">YOUR CREATIVE WORKSPACE</span>
              <h1>Create something <span>extraordinary.</span></h1>
              <p>
                Turn your imagination into cinematic stories.
              </p>
            </div>
            <div className="welcome-icon">✦</div>
          </div>

          <div className="section-heading">
            <h2>Studio Overview</h2>
            <span>YOUR PRODUCTION SPACE</span>
          </div>

          <div className="stats">
            <div className="stat-card">
              <span>PROJECTS</span>
              <strong>00</strong>
              <small>Your creative projects</small>
            </div>

            <div className="stat-card">
              <span>SCENES</span>
              <strong>00</strong>
              <small>Visual scenes created</small>
            </div>

            <div className="stat-card">
              <span>RENDERED VIDEOS</span>
              <strong>00</strong>
              <small>Completed exports</small>
            </div>
          </div>

          <div className="section-heading">
            <h2>Start Creating</h2>
            <span>PRODUCTION TOOLS</span>
          </div>

          <div className="tools-grid">
            {[
              ['✧', 'AI Director', 'Develop ideas and cinematic scripts'],
              ['▧', 'Scene Studio', 'Build and organize your scenes'],
              ['◈', 'Media Library', 'Manage images and character assets'],
              ['▶', 'Video Renderer', 'Compose and export your videos'],
              ['♫', 'Audio Studio', 'Voiceovers, music and sound effects'],
              ['⇧', 'Publishing', 'Review and approve publishing packages']
            ].map(([icon, title, description]) => (
              <button
                className="tool-card"
                key={title}
                onClick={() => setActiveTab(
                  title === 'Video Renderer' ? 'Rendering' :
                  title === 'Audio Studio' ? 'Rendering' :
                  title === 'Publishing' ? 'Publishing' :
                  title
                )}
              >
                <span className="tool-icon">{icon}</span>
                <strong>{title}</strong>
                <small>{description}</small>
                <span className="arrow">↗</span>
              </button>
            ))}
          </div>

          <div className="project-panel">
            <div>
              <span className="eyebrow">NEW PRODUCTION</span>
              <h2>Create a new video project</h2>
              <p>Give your next cinematic story a name.</p>
            </div>

            <input
              value={projectName}
              onChange={e => setProjectName(e.target.value)}
              placeholder="Enter project name"
            />

            <button
              className="create-btn"
              onClick={() => alert(
                projectName.trim()
                  ? 'Project creation module is coming next!'
                  : 'Enter a project name first.'
              )}
            >
              + New Project
            </button>
          </div>

          <footer>
            PIXELPORT AI VIDEO STUDIO · BUILT FOR CREATORS
          </footer>

        </section>
      </main>
    </div>
  )
}
