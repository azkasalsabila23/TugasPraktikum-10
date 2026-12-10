
function Projects() {
  const projects = [
    {
      number: '01',
      category: 'WEB DEVELOPMENT',
      title: 'Website Azka Frozen Food',
      description:
        'Website untuk memperkenalkan produk dan informasi Azka Frozen Food.',
      style: 'preview-one',
      label: 'AZKA FROZEN FOOD'
    },
    {
      number: '02',
      category: 'WEB DEVELOPMENT',
      title: 'Website Kantin Kampus',
      description:
        'Website informasi menu makanan dan minuman di kantin kampus.',
      style: 'preview-two',
      label: 'KANTIN KAMPUS'
    },
    {
      number: '03',
      category: 'DATA VISUALIZATION',
      title: 'Dashboard Data Mahasiswa',
      description:
        'Visualisasi data mahasiswa dalam bentuk informasi yang mudah dipahami.',
      style: 'preview-three',
      label: 'DATA DASHBOARD'
    }
  ]

  return (
    <section className="section-card projects-section" id="projects">
      <div className="section-heading">
        <div>
          <p className="section-label">SELECTED WORK</p>
          <h2>Proyek Saya</h2>
        </div>

        <span className="project-count">03 PROJECTS</span>
      </div>

      <div className="project-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.number}>
            <div className={`project-preview ${project.style}`}>
              <span className="preview-number">{project.number}</span>
              <div className="preview-window">
                <span className="preview-dot"></span>
                <span className="preview-dot"></span>
                <span className="preview-dot"></span>
                <h3>{project.label}</h3>
                <div className="preview-line"></div>
                <div className="preview-line short"></div>
              </div>
            </div>

            <div className="project-info">
              <p className="project-category">{project.category}</p>
              <h3>{project.title}</h3>
              <p className="project-description">
                {project.description}
              </p>
              <span className="project-link">Personal Project ↗</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Projects
