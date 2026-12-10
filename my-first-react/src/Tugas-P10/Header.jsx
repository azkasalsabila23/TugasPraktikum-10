
import fotoProfil from '../assets/foto-profil.jpg.jpeg'

function Header() {
  return (
    <header className="hero" id="home">
      <nav className="navbar">
        <a href="#home" className="logo">AS.</a>

        <div className="nav-links">
          <a href="#home" className="active">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
        </div>

        <a href="#contact" className="nav-contact">
          Contact ↗
        </a>
      </nav>

      <div className="hero-content">
        <div className="hero-text">
          <p className="hero-label">
            HELLO, WELCOME TO MY PORTFOLIO
          </p>

          <h1>
            Hi, I'm <span>Azka Salsabila.</span>
          </h1>

          <p className="hero-description">
            Mahasiswa Sistem Informasi yang tertarik pada
            teknologi, pengembangan web, dan dunia digital.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-button">
              Lihat Portofolio <span>↗</span>
            </a>

            <a href="#about" className="secondary-button">
              Tentang Saya
            </a>
          </div>
        </div>

        <div className="hero-image">
          <div className="image-backdrop"></div>
          <img
            src={fotoProfil}
            alt="Foto Profil Azka Salsabila"
            className="profile-photo"
          />
          <div className="image-caption">
            <span>✦</span> Information Systems Student
          </div>
        </div>
      </div>

      <div className="hero-bottom">
        <span>CREATIVE</span>
        <span>•</span>
        <span>CURIOUS</span>
        <span>•</span>
        <span>ALWAYS LEARNING</span>
      </div>
    </header>
  )
}

export default Header
