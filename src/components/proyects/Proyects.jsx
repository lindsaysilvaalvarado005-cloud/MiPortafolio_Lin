import "./Proyects.css"
import web4 from "../../assets/web4.png"
import web5 from "../../assets/web5.png"
import web6 from "../../assets/web6.png"

export default function Projects() {
  return (
    <section id="projects" className="projects-section">
      <h2 className="projects-heading">PROJECTS</h2>

      <div className="projects-container">
        <article className="project-card">
          <img src={web4} alt="Electrostation" />
          <h3 className="project-title">Electrostation</h3>
          <p className="project-description">
            Project for showing charging stations in Quito.
          </p>
          <div className="project-actions">
            <a href="#" className="btn-teal">Repositorio</a>
            <a href="#" className="btn-teal">Demo</a>
          </div>
        </article>

        <article className="project-card">
          <img src={web5} alt="Portfolio" />
          <h3 className="project-title">Portfolio</h3>
          <p className="project-description">
            Project to showcase my skills and abilities.
          </p>
          <div className="project-actions">
            <a href="#" className="btn-teal">Repositorio</a>
            <a href="#" className="btn-teal">Demo</a>
          </div>
        </article>

        <article className="project-card">
          <img src={web6} alt="MaquetSmart" />
          <h3 className="project-title">MaquetSmart</h3>
          <p className="project-description">
            Project for selling school models.
          </p>
          <div className="project-actions">
            <a href="#" className="btn-teal">Repositorio</a>
            <a href="#" className="btn-teal">Demo</a>
          </div>
        </article>
      </div>
    </section>
  );
}