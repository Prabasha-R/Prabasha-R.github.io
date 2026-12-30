import { useEffect } from 'react'

const pageMarkup = String.raw`
  <div class="background-glow"></div>
    <header class="site-header">
    <nav class="nav container">
      <div class="brand-group">
        <a class="brand" href="#home">PR<span>.</span></a>
      </div>

      <button class="menu-toggle" id="menuToggle" aria-label="Toggle navigation">☰</button>

      <div class="nav-links" id="navLinks">
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
        <button
          class="theme-toggle"
          id="themeToggle"
          type="button"
          aria-label="Switch to light mode"
          title="Toggle dark and light mode"
        >
          ☀
        </button>
      </div>
    </nav>
  </header>

  <main>
    <section class="hero container" id="home">
      <div class="terminal-ambient" aria-hidden="true">
        <div class="terminal-ambient-top"><i></i><i></i><i></i><span>~/prabasha/portfolio</span></div>
        <pre><b>const</b> developer = {
  name: <em>"Prabasha"</em>,
  role: <em>"Full Stack Developer"</em>,
  status: <em>"Always learning"</em>
};
<span> $ npm run build</span>
<span> ✓ compiled successfully</span></pre>
      </div>

      <div class="hero-copy">
        <div class="availability"><span></span> OPEN TO LEARNING & OPPORTUNITIES</div>
        <p class="eyebrow">HELLO, I'M</p>

        <h1 class="typing-name">
          <span id="typedName">Prabasha</span><br>
          <span class="name-second" id="typedSurname">Rathnayake.</span>
          <i class="typing-caret"></i>
        </h1>

        <h2 class="typing-title">
          <span id="typedRole">Software Engineering Undergraduate</span>
        </h2>

        <p class="hero-description">I build clean, user-friendly digital experiences and enjoy turning ideas into practical applications. Currently growing my skills in web development, software engineering, and modern technologies.</p>

        <div class="hero-actions">
          <a class="button primary magnetic" href="#projects">Explore My Work<span></span></a>
        </div>
</div> 

      <div class="hero-art" aria-label="Developer illustration">
        <div class="orbit orbit-one"></div>
        <div class="orbit orbit-two"></div>


        

        <div class="profile-photo-card">
          <div class="profile-photo-frame" id="profilePhotoFrame">
            <img src="/images/ " alt="My Photo" id="profilePhoto" />
            <span class="photo-placeholder"></span>
          </div>
          <div class="photo-card-caption"><span class="photo-status"></span> THE DEVELOPER <b>PR.</b></div>
        </div>

        <div class="code-card">
          <div class="code-top"><i></i><i></i><i></i><span>developer.js</span></div>
          <div class="code-lines">
            <p><b>01</b> <span class="purple">const</span> developer = {</p>
            <p><b>02</b> &nbsp; name: <span class="green">'Prabasha'</span>,</p>
            <p><b>03</b> &nbsp; role: <span class="green">'Full Stack Dev'</span>,</p>
            <p><b>04</b> &nbsp; passion: <span class="green">'Building'</span>,</p>
            <p><b>05</b> &nbsp; learning: <span class="green">'Every day'</span></p>
            <p><b>06</b> };</p>
            <p class="cursor-line"><b>07</b> <span class="purple">console</span>.log(developer);<span class="cursor"></span></p>
          </div>
        </div>

        <div class="floating-tag tag-top">{"{ }"} &nbsp; Clean Code</div>
        <div class="floating-tag tag-bottom">✦ &nbsp; Keep Building</div>
      </div>

      <a class="scroll-cue" href="#about">SCROLL TO EXPLORE <span>↓</span></a>
    </section>


<section class="section container reveal" id="about">
  <div class="section-heading">
    <p class="eyebrow">ABOUT ME</p>
    <h2>Curious mind.<br><span>Builder's mindset.</span></h2>

   <div class="about-photo-card">
  <div class="profile-photo-frame">
    <img
      src="/images/my01.JPG"
      alt="Prabasha Rathnayake"
    />
  </div>
  

  <div class="photo-card-caption">
    <span class="photo-status"></span>
    THE DEVELOPER <b>PR.</b>
  </div>
</div>
  </div>

  <div class="about-content">
    <p class="about-lead">I'm an aspiring developer focused on becoming a well-rounded Full Stack Developer.</p>
    <p>I enjoy learning how applications work from the user interface to the backend and database. Through personal and academic projects, I'm building practical experience with programming, problem-solving, and creating useful software.</p>

        <div class="hero-actions">
          <a class="button secondary magnetic" href="#contact">Contact Me</a>
        </div>

  </div>
</section>


  
<section class="section container reveal" id="skills">
  <div class="section-heading">
    <p class="eyebrow">MY TOOLKIT</p>
    <h2>Technologies I'm<br><span>working with.</span></h2>

    <div class="toolkit-descriptions">
  <p>Building responsive interfaces</p>
  <p>Learning application logic &amp; APIs</p>
  <p>Working with structured data</p>
  <p>Version control &amp; development</p>
</div>

    </div>
  </div>

  
<div class="skills-grid">
  <article class="skill-card reveal-item">
    <span class="skill-icon">⌘</span>
    <h3>Frontend</h3>
    <div class="technology-icons">
      <i class="fa-brands fa-html5"></i>
      <i class="fa-brands fa-css3-alt"></i>
      <i class="fa-brands fa-js"></i>
      <i class="fa-brands fa-react"></i>
    </div>
  </article>

  <article class="skill-card reveal-item">
    <span class="skill-icon">⚙</span>
    <h3>Backend</h3>
    <div class="technology-icons">
      <i class="fa-brands fa-node-js"></i>
      <i class="fa-solid fa-server"></i>
      <i class="fa-brands fa-java"></i>
    </div>
  </article>

  <article class="skill-card reveal-item">
    <span class="skill-icon">▤</span>
    <h3>Database</h3>
    <div class="technology-icons">
      <i class="fa-solid fa-database"></i>
      <i class="fa-solid fa-table"></i>
      <i class="fa-solid fa-layer-group"></i>
    </div>
  </article>

  <article class="skill-card reveal-item">
    <span class="skill-icon">◇</span>
    <h3>Tools</h3>
    <div class="technology-icons">
      <i class="fa-brands fa-git-alt"></i>
      <i class="fa-brands fa-github"></i>
      <i class="fa-solid fa-code"></i>
    </div>
  </article>
</div>

</section>


<section class="section container reveal" id="projects">
  <div class="section-heading project-heading">
    <div>
      <p class="eyebrow">MY WORKS</p>
      <h2>Things I've <span>built.</span></h2>
    </div>
  </div>

  <div class="projects-grid" id="projectsGrid">

    <!-- PROJECT 01 -->
    <article class="project-card featured reveal-item">
      <div class="project-number">PROJECT / 01</div>
      <div class="project-visual visual-gold">
        <span>Uni</span><b>Management</b><i>✦</i>
      </div>
      <div class="project-info">
        <div>
          <h3>University Management System</h3>
          <p>Java Swing desktop application with a black-and-gold interface and SQLite database.</p>
        </div>
        <span class="project-arrow">↗</span>
      </div>
      <div class="tags">
        <span>Java</span><span>Java Swing</span><span>SQLite</span>
      </div>
      <a class="project-link" href="https://github.com/Prabasha-R/University-Management-System" target="_blank" rel="noreferrer">View on GitHub ↗</a>
    </article>

    <!-- PROJECT 02 -->
    <article class="project-card reveal-item">
      <div class="project-number">PROJECT / 02</div>
      <div class="project-visual visual-blue">
        <span class="cross">✚</span>
        <strong>MEDICARE</strong>
        <small>HEALTHCARE MANAGEMENT</small>
      </div>
      <div class="project-info">
        <div>
          <h3>Medicare Management System</h3>
          <p>A healthcare-focused software project designed to support healthcare management.</p>
        </div>
        <span class="project-arrow">↗</span>
      </div>
      <div class="tags">
        <span>Java</span><span>Database</span>
      </div>
      <a class="project-link" href="https://github.com/Prabasha-R" target="_blank" rel="noreferrer">View GitHub Profile ↗</a>
    </article>

    <!-- PROJECT 03 -->
    <article class="project-card reveal-item">
      <div class="project-number">PROJECT / 03</div>
      <div class="project-visual visual-light">
        <span>SHOP</span><b>EVERYTHING.</b><i>＋</i>
      </div>
      <div class="project-info">
        <div>
          <h3>MERN Shopping Website</h3>
          <p>An all-in-one online shopping store concept with a premium black-and-white design.</p>
        </div>
        <span class="project-arrow">↗</span>
      </div>
      <div class="tags">
        <span>MongoDB</span><span>Express</span><span>React</span><span>Node.js</span>
      </div>
      <a class="project-link" href="https://github.com/Prabasha-R" target="_blank" rel="noreferrer">View GitHub Profile ↗</a>
    </article>

    <!-- PROJECT 04 -->
    <article class="project-card extra-project reveal-item">
      <div class="project-number">PROJECT / 04</div>
      <div class="project-visual visual-blue">
        <span>Explore</span><b>LANKA</b><i>✦</i>
      </div>
      <div class="project-info">
        <div>
          <h3>ExploreLanka</h3>
          <p>A responsive Sri Lanka travel discovery website featuring destination search, category filters, tour packages and booking enquiry demos.</p>
        </div>
        <span class="project-arrow">↗</span>
      </div>
      <div class="tags">
        <span>HTML</span><span>CSS</span><span>JavaScript</span>
      </div>
      <a class="project-link" href="https://github.com/Prabasha-R/ExploreLanka" target="_blank" rel="noreferrer">View on GitHub ↗</a>
    </article>

    <!-- PROJECT 05 -->
    <article class="project-card extra-project reveal-item">
      <div class="project-number">PROJECT / 05</div>
      <div class="project-visual visual-gold">
        <span>CALC</span><b>01 + 02</b><i>＝</i>
      </div>
      <div class="project-info">
        <div>
          <h3>Calculator</h3>
          <p>A simple calculator application designed to perform basic arithmetic operations through an easy-to-use interface.</p>
        </div>
        <span class="project-arrow">↗</span>
      </div>
      <div class="tags">
        <span>Calculator</span><span>Application</span>
      </div>
      <a class="project-link" href="https://github.com/Prabasha-R/Calculator" target="_blank" rel="noreferrer">View on GitHub ↗</a>
    </article>

    <!-- PROJECT 06 -->
    <article class="project-card extra-project reveal-item">
      <div class="project-number">PROJECT / 06</div>
      <div class="project-visual visual-light">
        <span>WORD</span><b>CRAFT</b><i>✦</i>
      </div>
      <div class="project-info">
        <div>
          <h3>WordCraft</h3>
          <p>A simple word-building game where players arrange letters to create meaningful words.</p>
        </div>
        <span class="project-arrow">↗</span>
      </div>
      <div class="tags">
        <span>Word Game</span><span>Game</span>
      </div>
      <a class="project-link" href="https://github.com/Prabasha-R/WordCraft" target="_blank" rel="noreferrer">View on GitHub ↗</a>
    </article>

  </div>
<div class="view-more-container" style="width: 100%; display: flex; justify-content: center; align-items: center;">
  <button class="button secondary view-more-btn" id="viewMoreProjects" type="button" aria-expanded="false">
    View More Projects
  </button>
</div>
</section>


    <section class="contact-section reveal" id="contact">
      <div class="container contact-inner">
        <p class="eyebrow">04 / LET'S CONNECT</p>
        <h2>Have an idea?<br><span>Let's build it.</span></h2>
        <p>I'm always interested in learning, collaborating, and connecting with people in tech.</p>
        <a class="button primary magnetic" href="mailto:prabasha0118@gmail.com">Send Me an Email </a>




        <div class="social-links">
  <a class="social-icon" href="https://github.com/Prabasha-R" target="_blank" rel="noreferrer">
    <i class="fa-brands fa-github"></i>
    <span>GitHub</span>
  </a>

  <a class="social-icon" href="mailto:prabasha0118@gmail.com">
    <i class="fa-solid fa-envelope"></i>
    <span>Gmail</span>
  </a>

  <a class="social-icon" href="https://www.linkedin.com/in/prabasha-rathnayake/" target="_blank" rel="noreferrer">
    <i class="fa-brands fa-linkedin"></i>
    <span>LinkedIn</span>
  </a>
</div>








        <div class="contact-details">
          <span>© <span id="year">2026</span> Prabasha Rathnayake</span>
        </div>
      </div>
    </section>
  </main>

  <!--
  ACCESSIBILITY WIDGET TEMPORARILY DISABLED
  -->

  <script src="script.js"></script>
`

export default function App() {
  useEffect(() => {
    const menuToggle = document.getElementById('menuToggle')

    // DARK / LIGHT MODE
    const themeToggle = document.getElementById('themeToggle')

    const savedTheme = localStorage.getItem('portfolio-theme') || 'dark'

    document.documentElement.setAttribute('data-theme', savedTheme)

    const updateThemeButton = () => {
      const isDark = document.documentElement.dataset.theme === 'dark'

      if (themeToggle) {
        themeToggle.textContent = isDark ? '☀' : '☾'
        themeToggle.setAttribute(
          'aria-label',
          isDark ? 'Switch to light mode' : 'Switch to dark mode'
        )
      }
    }

    updateThemeButton()

    const toggleTheme = () => {
      const currentTheme = document.documentElement.dataset.theme
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark'

      document.documentElement.setAttribute('data-theme', newTheme)
      localStorage.setItem('portfolio-theme', newTheme)

      updateThemeButton()
    }

    themeToggle?.addEventListener('click', toggleTheme)
        /*
    ==========================================
       ACCESSIBILITY WIDGET - TEMPORARILY OFF
    ==========================================
    */

    // MOBILE NAVIGATION
    const navLinks = document.getElementById('navLinks')

    const toggleMenu = () => navLinks?.classList.toggle('open')
    menuToggle?.addEventListener('click', toggleMenu)

    const closeMenu = () => navLinks?.classList.remove('open')
    navLinks?.querySelectorAll('a').forEach((link) =>
      link.addEventListener('click', closeMenu)
    )


    // VIEW MORE PROJECTS
const projectsGrid = document.getElementById('projectsGrid')
const viewMoreBtn = document.getElementById('viewMoreProjects')

const toggleProjects = () => {
  if (!projectsGrid || !viewMoreBtn) return

  const isExpanded = projectsGrid.classList.toggle('show-all')

  if (isExpanded) {
    // Reveal all additional project cards
    const extraProjects = projectsGrid.querySelectorAll('.extra-project')

    extraProjects.forEach((card) => {
      card.classList.add('is-visible')
    })

    viewMoreBtn.textContent = 'View Less'
    viewMoreBtn.setAttribute('aria-expanded', 'true')
  } else {
    viewMoreBtn.textContent = 'View More Projects'
    viewMoreBtn.setAttribute('aria-expanded', 'false')
  }
}

viewMoreBtn?.addEventListener('click', toggleProjects)


    // CURRENT YEAR
    const year = document.getElementById('year')
    if (year) year.textContent = new Date().getFullYear()

    // SCROLL REVEAL ANIMATIONS
    const revealTargets = document.querySelectorAll('.reveal, .reveal-item')
    let observer

    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver((entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            currentObserver.unobserve(entry.target)
          }
        })
      }, { threshold: 0.12 })

      revealTargets.forEach((item) => observer.observe(item))
    } else {
      revealTargets.forEach((item) => item.classList.add('is-visible'))
    }

    // PROFILE PHOTO
    const profilePhoto = document.getElementById('profilePhoto')
    const profilePhotoFrame = document.getElementById('profilePhotoFrame')

    const handlePhotoError = () => profilePhotoFrame?.classList.add('no-photo')
    const handlePhotoLoad = () => profilePhotoFrame?.classList.remove('no-photo')

    profilePhoto?.addEventListener('error', handlePhotoError)
    profilePhoto?.addEventListener('load', handlePhotoLoad)

    // NAV AVATAR
    const navAvatar = document.getElementById('navAvatar')

    const handleAvatarError = () => {
      if (navAvatar) navAvatar.style.display = 'none'
    }

    navAvatar?.addEventListener('error', handleAvatarError)

    // TYPEWRITER INTRO
    const typedName = document.getElementById('typedName')
    const typedSurname = document.getElementById('typedSurname')
    const typedRole = document.getElementById('typedRole')

    const timeouts = []

    const typeText = (element, value, speed, done) => {
      let index = 0

      const write = () => {
        if (!element) return

        element.textContent = value.slice(0, index++)

        if (index <= value.length) {
          timeouts.push(window.setTimeout(write, speed))
        } else if (done) {
          done()
        }
      }

      write()
    }

    if (typedName && typedSurname && typedRole) {
      typedName.textContent = ''
      typedSurname.textContent = ''
      typedRole.textContent = ''

      typeText(typedName, 'Prabasha', 105, () => {
        typeText(typedSurname, 'Rathnayake.', 95, () => {
          timeouts.push(
            window.setTimeout(
              () => typeText(
                typedRole,
                'Software Engineering Undergraduate | Aspiring Developer',
                65
              ),
              180
            )
          )
        })
      })
    }

    // CLEANUP
return () => {
  themeToggle?.removeEventListener('click', toggleTheme)

  menuToggle?.removeEventListener('click', toggleMenu)

  navLinks?.querySelectorAll('a').forEach((link) =>
    link.removeEventListener('click', closeMenu)
  )

  viewMoreBtn?.removeEventListener('click', toggleProjects)

  observer?.disconnect()

  profilePhoto?.removeEventListener('error', handlePhotoError)
  profilePhoto?.removeEventListener('load', handlePhotoLoad)

  navAvatar?.removeEventListener('error', handleAvatarError)

  timeouts.forEach(window.clearTimeout)
}
}, [])

return <div dangerouslySetInnerHTML={{ __html: pageMarkup }} />
}
