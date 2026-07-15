import "./App.css";
function App() {
 return (
        <div className="container">
          <nav className="navbar">
            <div className="logo">@aanderwhite</div>
        <ul className="nav-links">
      <li>About</li>
      <li>Projects</li>
      <li>Skills</li>
      <li>Contact</li>
      </ul>
        </nav>
        <section className="hero">
              <span className="tag">
         National University MOA • BS Information Technology
      </span>
      <h1>
         April Mark
      <br />
         Sarmiento
      </h1>
    <p>
         Information Technology student with an interest in web development,
         graphic design, and front-end technologies. I enjoy building clean,
         responsive, and user-friendly digital experiences.
    </p>
        <div className="buttons">
        <button>View Projects</button>
        <button className="outline">Contact Me</button>
          </div>
    </section>
    <section className="section">
      <h2>About</h2>
      <p>
         I am currently a 4th year Information Technology student at
         National University MOA. Alongside my studies, I work on personal
         projects involving web development, graphic design, and digital
         content creation. I continuously explore new technologies and improve
         my skills through hands-on learning.
        </p>
          </section>
      <section className="section">
        <h2>Projects</h2>
          <div className="cards">
        <div className="card">
        <h3>Creators Garments</h3>
<p>
             Branding, marketing materials, and social media content for a
             local clothing business.
        </p>
            </div>
        <div className="card">
          <h3>Portfolio Website</h3>
                <p>
             Personal portfolio built using ReactJS.
      </p>
        </div>
          <div className="card">
      <h3>Student Management System</h3>
          <p>
             Academic project focused on managing student information and
             records efficiently.
        </p>
        </div>
          </div>
        </section>
      <section className="section">
      <h2>Skills</h2>
      <div className="skills">
      <span>HTML</span>
      <span>CSS</span>
      <span>JavaScript</span>
      <span>ReactJS</span>
      <span>Java</span>
      <span>Graphic Design</span>
          </div>
      </section>
        <section className="section contact">
      <h2>Contact</h2>
        <p>Bacoor, Cavite, Philippines</p>
        <p>aaprilsarmiento@gmail.com</p>
        <p>github.com/Aanderwhite</p>
      </section>
          <footer className="footer">
       © 2026 April Mark Sarmiento
        </footer>
        </div>
      );
    }
export default App;
