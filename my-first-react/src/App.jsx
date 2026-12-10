
import './App.css'
import Header from './Tugas-P10/Header'
import About from './Tugas-P10/About'
import Projects from './Tugas-P10/Projects'

function App() {
  return (
    <>
      <Header />

      <main className="container">
        <About />

        <section className="section-card" id="skills">
          <div className="section-heading">
            <div>
              <p className="section-label">WHAT I CAN DO</p>
              <h2>Skills</h2>
            </div>
            <span className="heading-line"></span>
          </div>

          <div className="skills-grid">
            <div className="skill-item">
              <span>HTML</span>
              <p>HTML</p>
            </div>
            <div className="skill-item">
              <span>CSS</span>
              <p>CSS</p>
            </div>
            <div className="skill-item">
              <span>JS</span>
              <p>JavaScript</p>
            </div>
            <div className="skill-item">
              <span>⚛</span>
              <p>React</p>
            </div>
            <div className="skill-item">
              <span>DB</span>
              <p>MySQL</p>
            </div>
            <div className="skill-item">
              <span>UI</span>
              <p>UI/UX Design</p>
            </div>
          </div>
        </section>

        <Projects />

        <section className="contact-section" id="contact">
          <div>
            <p className="section-label">CONTACT ME</p>
            <h2>Hubungi Saya</h2>
            <p>
              Terima kasih sudah mengunjungi portofolio saya.
              Jangan ragu untuk menghubungi saya.
            </p>
          </div>

          <a href="mailto:emailkamu@example.com" className="contact-button">
            Hubungi Saya ↗
          </a>
        </section>
      </main>

      <footer className="footer">
        <p>© 2026 Azka Salsabila. All rights reserved.</p>
        <p>Designed with care.</p>
      </footer>
    </>
  )
}

export default App
