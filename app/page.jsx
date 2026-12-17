export default function Home() {
  return (
    <>
      <div className="maindiv">

        <nav className="navbar">
          <div className="logo">
            Web<span>Hub</span>
          </div>



          <div className="nav-links">
            <a href="#">How it works</a>
            <a href="#">Roadmap</a>
            <a href="#">Websites</a>
          </div>
        </nav>
        <div className="hero-container">
          <main className="hero">
            <section className="hero-content">

              <p className="tagline">
                For students learning web development
              </p>

              <h1>
                Learn React and Next.js, step by step.
              </h1>

              <p className="description">
                A 6-step roadmap. Every step comes with the right websites,
                when to use them, and whether they are free or paid.
              </p>

              <button className="hero-btn">
                Get started
              </button>

            </section>
          </main>

          <div className="roadmap-container">

            <div className="roadmap-card">
              <h3><span>1.</span> Learn</h3>
              <p>
                From the basics to React and Next.js, in the right order.
              </p>
            </div>

            <div className="roadmap-card">
              <h3><span>2.</span> Build</h3>
              <p>
                Make attractive sites with animation libraries.
              </p>
            </div>

            <div className="roadmap-card">
              <h3><span>3.</span> Go live</h3>
              <p>
                Deploy your site and show it in your portfolio.
              </p>
            </div>
          </div>
        </div>

      </div>
      <div className="roadmap-section">

        <h1 className="roadmap-heading">Your roadmap</h1>

        <div className="roadmap-steps">
          <div className="step"><p>1.  <span className="linee"> HTML, CSS and JS basics </span></p></div>
          <div className="step"><p>2.  <span className="linee"> Master JavaScript</span> </p></div>
          <div className="step"><p>2.   <span className="linee">Master JavaScript</span></p></div>
          <div className="step"><p>3.   <span className="linee">Learn React</span></p></div>
          <div className="step"><p>4.  <span className="linee"> Learn Next.js</span></p></div>
          <div className="step"><p>5.  <span className="linee"> Animation and UI</span></p></div>
          <div className="step"><p>6.  <span className="linee"> Deploy and practice</span></p></div>

        </div>
      </div>
      <div className="websites-section">
        <h2 className="mainhead">Explore Websites</h2>
        <p className="web-subtitle">Find the best websites to learn web development.</p>

        <input
          type="text"
          className="search-box"
          placeholder="Search websites..."
        />

        <div className="websites-grid">

          <div className="web-card">
            <h3>W3Schools</h3>
            <p>Learn HTML, CSS and JavaScript with simple tutorials.</p>
            <a href="https://www.w3schools.com/" target="_blank">Visit Website ↗</a>
          </div>

          <div className="web-card">
            <h3>MDN Web Docs</h3>
            <p>Learn web development with detailed documentation.</p>
            <a href="https://developer.mozilla.org/" target="_blank">Visit Website ↗</a>
          </div>

          <div className="web-card">
            <h3>CodeWithHarry</h3>
            <p>Learn coding through easy Hindi tutorials.</p>
            <a href="https://www.codewithharry.com/" target="_blank">Visit Website ↗</a>
          </div>

          <div className="web-card">
            <h3>JavaScript.info</h3>
            <p>Understand JavaScript from basic to advanced.</p>
            <a href="https://javascript.info/" target="_blank">Visit Website ↗</a>
          </div>

          <div className="web-card">
            <h3>React Docs</h3>
            <p>Learn React with official guides and examples.</p>
            <a href="https://react.dev/" target="_blank">Visit Website ↗</a>
          </div>

          <div className="web-card">
            <h3>Next.js Docs</h3>
            <p>Learn Next.js and build modern web applications.</p>
            <a href="https://nextjs.org/docs" target="_blank">Visit Website ↗</a>
          </div>

        </div>
      </div>
      <footer className="footer">

    <h2>Dev<span>Hub</span></h2>

    <p className="footer-desc">
        Your journey to web development starts here.
    </p>

    <div className="footer-links">
        <a href="#">Home</a>
        <a href="#roadmap">Roadmap</a>
        <a href="#websites">Websites</a>
        <a href="#about">About</a>
    </div>

    <div className="footer-bottom">
        <p>© 2026 DevHub. All rights reserved.</p>
        <p>Developed by <strong>Prince </strong>  |  
            <a href="mailto:princechoudhary2202@gmail.com">
                princechoudhary2202@gmail.com
            </a>
        </p>
    </div>

</footer>
    

    </>
  )
}
