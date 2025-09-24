import './index.css';  // Certifique-se de importar o arquivo CSS

export default function Home() {
  return (
    <div className="bg-color"> {/* Aplica a classe CSS ao contêiner principal */}
      <div style={styles.container}> {/* Esta div vai conter a imagem e o texto */}
        <h1>HOME</h1>
        <img src="/imagem.jpg" alt="imagem" />
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: 'flex',
    justifyContent: 'center', // Centraliza horizontalmente
    alignItems: 'center', // Centraliza verticalmente
    flexDirection: 'column', // Coloca o texto em cima da imagem, caso precise
    height: '100%', // Agora ocupa 100% da altura da div pai
    textAlign: 'center', // Centraliza o texto
  },
};

  