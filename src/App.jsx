
import { useEffect } from 'react'

const pageMarkup = String.raw`
  <div class="background-glow"></div>
    <header class="site-header">
    <nav class="nav container">
      <div class="brand-group">
        <a class="brand" href="#home">PR<span>.</span></a>
        <a class="nav-avatar" href="#home" aria-label="Go to home"><img src="/images/my01.JPG"Prabasha profile photo" id="navAvatar"><span>PR</span></a>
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
          <a class="button primary magnetic" href="#projects">Explore My Work <span>↗</span></a>
          <a class="button secondary magnetic" href="#contact">Get In Touch</a>
        </div>

        <div class="social-links">
          <a class="social-icon" href="https://github.com/Prabasha-R" target="_blank" rel="noreferrer" aria-label="GitHub"><i class="fa-brands fa-github"></i><span>GitHub</span><b>↗</b></a>
          <a class="social-icon" href="mailto:prabasha0118@gmail.com" aria-label="Gmail"><i class="fa-solid fa-envelope"></i><span>Gmail</span><b>↗</b></a>
          <a class="social-icon" href="https://www.linkedin.com/in/prabasha-rathnayake?utm_source=share_via&utm_content=profile&utm_medium=member_ios" target="_blank" rel="noreferrer" aria-label="LinkedIn"><i class="fa-brands fa-linkedin"></i><span>LinkedIn</span><b>↗</b></a>
        </div>
      </div>

      <div class="hero-art" aria-label="Developer illustration">
        <div class="orbit orbit-one"></div>
        <div class="orbit orbit-two"></div>

        <div class="profile-photo-card">
          <div class="profile-photo-frame" id="profilePhotoFrame">
            <img src="/images/my01.JPG"My Photo" />
            <span class="photo-placeholder">YOUR<br>PHOTO</span>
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
      </div>

      <div class="about-content">
        <p class="about-lead">I'm an aspiring developer focused on becoming a well-rounded Full Stack Developer.</p>
        <p>I enjoy learning how applications work from the user interface to the backend and database. Through personal and academic projects, I'm building practical experience with programming, problem-solving, and creating useful software.</p>

        <div class="stats">
          <div><strong>01</strong><span>Always learning</span></div>
          <div><strong>∞</strong><span>Ideas to build</span></div>
          <div><strong>100%</strong><span>Curiosity</span></div>
        </div>
      </div>
    </section>

    <section class="section container reveal" id="skills">
      <div class="section-heading">
        <p class="eyebrow">MY TOOLKIT</p>
        <h2>Technologies I'm<br><span>working with.</span></h2>
      </div>

      <div class="skills-grid">
        <article class="skill-card reveal-item">
          <span class="skill-icon">⌘</span>
          <h3>Frontend</h3>
          <p>HTML · CSS · JavaScript · React</p>
          <small>Building responsive interfaces</small>
        </article>

        <article class="skill-card reveal-item">
          <span class="skill-icon">⚙</span>
          <h3>Backend</h3>
          <p>Node.js · Express · Java</p>
          <small>Learning application logic & APIs</small>
        </article>

        <article class="skill-card reveal-item">
          <span class="skill-icon">▤</span>
          <h3>Database</h3>
          <p>MongoDB · SQLite · SQL</p>
          <small>Working with structured data</small>
        </article>

        <article class="skill-card reveal-item">
          <span class="skill-icon">◇</span>
          <h3>Tools</h3>
          <p>Git · GitHub · VS Code</p>
          <small>Version control & development</small>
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

      <div class="projects-grid">
        <article class="project-card featured reveal-item">
          <div class="project-number">PROJECT / 01</div>
          <div class="project-visual visual-gold"><span>Uni</span><b>Management</b><i>✦</i></div>

          <div class="project-info">
            <div>
              <h3>University Management System</h3>
              <p>Java Swing desktop application with a black-and-gold interface and SQLite database.</p>
            </div>
            <span class="project-arrow">↗</span>
          </div>

          <div class="tags"><span>Java</span><span>Java Swing</span><span>SQLite</span></div>
          <a class="project-link" href="https://github.com/Prabasha-R/University-Management-System" target="_blank" rel="noreferrer">View on GitHub ↗</a>
        </article>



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
              <p>A healthcare-focused software project. Add a short summary of its features and technologies.</p>
            </div>
            <span class="project-arrow">↗</span>
          </div>
          

          <div class="tags"><span>Java</span><span>Database</span></div>
          <a class="project-link" href="https://github.com/Prabasha-R" target="_blank" rel="noreferrer">View GitHub Profile ↗</a>


          
        </article>


        <article class="project-card reveal-item">
          <div class="project-number">PROJECT / 03</div>
          <div class="project-visual visual-light"><span>SHOP</span><b>EVERYTHING.</b><i>＋</i></div>

          <div class="project-info">
            <div>
              <h3>MERN Shopping Website</h3>
              <p>An all-in-one online shopping store concept with a premium black-and-white design.</p>
            </div>
            <span class="project-arrow">↗</span>
          </div>

          <div class="tags"><span>MongoDB</span><span>Express</span><span>React</span><span>Node.js</span></div>
          <a class="project-link" href="https://github.com/Prabasha-R" target="_blank" rel="noreferrer">View GitHub Profile ↗</a>
        </article>






        
        <!-- <article class="project-card reveal-item">
          <div class="project-number">PROJECT / 03</div>
          <div class="project-visual visual-light"><span>SHOP</span><b>EVERYTHING.</b><i>＋</i></div>

          <div class="project-info">
            <div>
              <h3>MERN Shopping Website</h3>
              <p>An all-in-one online shopping store concept with a premium black-and-white design.</p>
            </div>
            <span class="project-arrow">↗</span>
          </div>

          <div class="tags"><span>MongoDB</span><span>Express</span><span>React</span><span>Node.js</span></div>
          <a class="project-link" href="https://github.com/Prabasha-R" target="_blank" rel="noreferrer">View GitHub Profile ↗</a>
        </article> -->



      </div>
    </section>


  
    



    <section class="contact-section reveal" id="contact">
      <div class="container contact-inner">
        <p class="eyebrow">04 / LET'S CONNECT</p>
        <h2>Have an idea?<br><span>Let's build it.</span></h2>
        <p>I'm always interested in learning, collaborating, and connecting with people in tech.</p>
        <a class="button primary magnetic" href="mailto:prabasha0118@gmail.com">Send Me an Email ↗</a>

        <div class="contact-details">
          <span>Sri Lanka</span>
          <a href="https://github.com/Prabasha-R" target="_blank" rel="noreferrer">github.com/Prabasha-R ↗</a>
          <span>© <span id="year">2026</span> Prabasha Rathnayake</span>
        </div>
      </div>
    </section>
  </main>

  <!--
  ACCESSIBILITY WIDGET TEMPORARILY DISABLED

  <div class="accessibility-widget">
    <button
      class="accessibility-toggle"
      id="accessibilityToggle"
      type="button"
      aria-label="Open accessibility settings"
      aria-expanded="false"
      title="Accessibility Settings"
    >
      ♿
    </button>

    <div class="accessibility-panel" id="accessibilityPanel">
      <h3>Accessibility</h3>
      <p>Customize your viewing experience.</p>

      <div class="accessibility-options">
        <button type="button" data-a11y="large-text">A+ Increase Text Size</button>
        <button type="button" data-a11y="normal-text">A− Normal Text Size</button>
        <button type="button" data-a11y="high-contrast">◐ High Contrast</button>
        <button type="button" data-a11y="grayscale">◑ Grayscale</button>
        <button type="button" data-a11y="highlight-links">🔗 Highlight Links</button>
        <button type="button" data-a11y="readable-font">Aa Readable Font</button>
      </div>

      <button class="accessibility-reset" id="accessibilityReset" type="button">
        Reset Settings
      </button>
    </div>
  </div>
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

    // ACCESSIBILITY WIDGET
    const accessibilityToggle =
      document.getElementById('accessibilityToggle')

    const accessibilityPanel =
      document.getElementById('accessibilityPanel')

    const accessibilityReset =
      document.getElementById('accessibilityReset')

    const toggleAccessibility = () => {
      const isOpen = accessibilityPanel?.classList.toggle('open')

      accessibilityToggle?.setAttribute(
        'aria-expanded',
        String(Boolean(isOpen))
      )
    }

    accessibilityToggle?.addEventListener(
      'click',
      toggleAccessibility
    )

    // ACCESSIBILITY OPTIONS
    const accessibilityClasses = [
      'a11y-large-text',
      'a11y-larger-text',
      'a11y-high-contrast',
      'a11y-grayscale',
      'a11y-highlight-links',
      'a11y-readable-font'
    ]

    const resetAccessibility = () => {
      document.documentElement.classList.remove(
        ...accessibilityClasses
      )

      document.querySelectorAll('[data-a11y]').forEach((button) => {
        button.classList.remove('active')
        button.setAttribute('aria-pressed', 'false')
      })
    }

    const preventAccessibilityFocusScroll = (event) => {
      if (event.target.closest('[data-a11y]')) {
        event.preventDefault()
      }
    }

    accessibilityPanel?.addEventListener(
      'mousedown',
      preventAccessibilityFocusScroll
    )

    const handleAccessibility = (event) => {
      const button = event.target.closest('[data-a11y]')
      if (!button) return

      event.preventDefault()
      const currentScrollY = window.scrollY
      const option = button.dataset.a11y

      if (option === 'normal-text') {
        document.documentElement.classList.remove(
          'a11y-large-text',
          'a11y-larger-text'
        )

        document.querySelectorAll(
          '[data-a11y="large-text"], [data-a11y="normal-text"]'
        ).forEach((item) => {
          item.classList.remove('active')
          item.setAttribute('aria-pressed', 'false')
        })

        return
      }

      if (option === 'large-text') {
        const root = document.documentElement

        if (root.classList.contains('a11y-large-text')) {
          root.classList.remove('a11y-large-text')
          root.classList.add('a11y-larger-text')
        } else {
          root.classList.remove('a11y-larger-text')
          root.classList.add('a11y-large-text')
        }

        return
      }

      accessibilityPanel.classList.remove('open')
      accessibilityToggle.setAttribute('aria-expanded', 'false')

      const className = `a11y-${option}`
      const enabled = document.documentElement.classList.toggle(className)

      button.classList.toggle('active', enabled)
      button.setAttribute('aria-pressed', String(enabled))

      button.blur()

      requestAnimationFrame(() => {
        window.scrollTo(0, currentScrollY)
      })
    }

    accessibilityPanel?.addEventListener(
      'click',
      handleAccessibility
    )

    accessibilityReset?.addEventListener(
      'click',
      resetAccessibility
    )

    END OF ACCESSIBILITY WIDGET
    */

    // MOBILE NAVIGATION
    const navLinks = document.getElementById('navLinks')

    const toggleMenu = () => navLinks?.classList.toggle('open')
    menuToggle?.addEventListener('click', toggleMenu)

    const closeMenu = () => navLinks?.classList.remove('open')
    navLinks?.querySelectorAll('a').forEach((link) =>
      link.addEventListener('click', closeMenu)
    )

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

      /*
      // ACCESSIBILITY EVENT LISTENERS - TEMPORARILY OFF

      accessibilityPanel?.removeEventListener(
        'mousedown',
        preventAccessibilityFocusScroll
      )

      accessibilityToggle?.removeEventListener(
        'click',
        toggleAccessibility
      )

      accessibilityPanel?.removeEventListener(
        'click',
        handleAccessibility
      )

      accessibilityReset?.removeEventListener(
        'click',
        resetAccessibility
      )
      */

      menuToggle?.removeEventListener('click', toggleMenu)

      navLinks?.querySelectorAll('a').forEach((link) =>
        link.removeEventListener('click', closeMenu)
      )

      observer?.disconnect()

      profilePhoto?.removeEventListener('error', handlePhotoError)
      profilePhoto?.removeEventListener('load', handlePhotoLoad)

      navAvatar?.removeEventListener('error', handleAvatarError)

      timeouts.forEach(window.clearTimeout)
    }
  }, [])

  return <div dangerouslySetInnerHTML={{ __html: pageMarkup }} />
}
