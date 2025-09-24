import "./index.css";

export default function NotFound() {
  return (
    <section className="page_error">
      <div className="container">
        <div className="row">
          <div className="page_error_animation">
            <h1>404</h1>
          </div>
          <h3>Parece que você está perdido</h3>
          <p>a página que você está procurando não está disponível!</p>
          <a href="/" target="_self" className="button">
            Ir para Home
          </a>
        </div>
      </div>
    </section>
  );
}
