"use client"

import Image from "next/image";
import styles from "./style.module.css"

export default function Home() {
  return (
    <div className={styles.body}>
      <header>
        <div>
        </div>
        <nav>
          <h1>Nome do Escritório</h1>
          <a href="#home">Início</a>
          <a href="#sobre">Sobre Nós</a>
          <a href="#areas">Áreas de Atuação</a>
          <a href="#equipe">Equipe</a>
          <a href="#artigos">Artigos</a>
          <a href="#contato">Contato</a>
        </nav>
      </header>

      <section id="home" className={styles.hero}>
        <h2>Excelência, Ética e Compromisso com o seu Direito</h2>
        <p>Assessoria jurídica estratégica para pessoas físicas e jurídicas.</p>
        <a href="#contato">Agende uma Consulta</a>
      </section>

      <section id="sobre" className={styles.sobre}>
        <h2>Sobre o Escritório</h2>
        <p>
          Fundado com o propósito de oferecer soluções jurídicas eficazes,
          nosso escritório atua com foco na ética, transparência e excelência técnica.
        </p>
        <Image
          src="/SalaDeAdvocacia.jpeg"
          alt="foto do nosso escritório"
          width={800}
          height={600}
        />
      </section>

      <section id="areas">
        <h2>Areas de Atuação</h2>
        <div id="grid" className={styles.areasGrid}>
          <div>
            <h3>Direito Civil</h3>
            <p>Contratos, responsabilidade civil, indenizações judiciais.</p>
          </div>
          <div>
            <h3>Direito Trabalhista</h3>
            <p>Reclamações trabalhistas, defesa empresarial e consultoria preventiva.</p>
          </div>
          <div>
            <h3>Direito Empresarial</h3>
            <p>Assessoria societária, contratos empresariais e compliance.</p>
          </div>
          <div>
            <h3>Direito Previdenciário</h3>
            <p>Aposentadorias, benefícios e revisões previdenciárias entre outros, entre em cntt.</p>
          </div>
        </div>
      </section>

      <section id="equipe" className={styles.equipe}>
        <h2>Nossa Equipe</h2>
        <div>
          <div>
            <Image
              src="/primeiroAdvogado.jpeg"
              alt="Robson, nosso primeiro advogado"
              width={800}
              height={600}
            />
            <h3>Dr. Nome Sobrenome</h3>
            <p>OAB/UF 00000</p>
          </div>
          <div>
            <Image
              src="/segundoAdvogado.jpeg"
              alt="Cleber, nosso segundo advogado"
              width={800}
              height={600}
            />
            <h3>Dra. Nome Sobrenome</h3>
            <p>OAB/UF 00000</p>
          </div>
        </div>
      </section>

      <section id="artigos" className={styles.artigos}>
        <h2>Artigos e Notícias</h2>
        <article>
          <h3>Título do Artigo Jurídico</h3>
          <p>Resumo breve do conteúdo do artigo jurídico publicado no blog.</p>
          <a href="#">Leia mais</a>
        </article>
      </section>

      <section id="contato" className={styles.contato}>
        <h2>Fale Conosco</h2>
        <form action="#" method="post">
          <div>
            <label htmlFor="nome">Nome</label>
            <input type="text" id="nome" name="nome" required />
          </div>
          <div>
            <label htmlFor="email">E-mail</label>
            <input type="email" id="email" name="email" required />
          </div>
          <div>
            <label htmlFor="telefone">Telefone</label>
            <input type="tel" id="telefone" name="telefone" />
          </div>
          <div>
            <label htmlFor="mensagem">Mensagem</label>
            <textarea id="mensagem" name="mensagem" required></textarea>
          </div>
          <button type="submit" id="enviar" className={styles.sendButton}>Enviar Mensagem</button>
        </form>

        <div className={styles.infoContato}>
          <p><strong>Endereço:</strong> Rua Exemplo, 123 - Centro</p>
          <p><strong>Telefone:</strong> (00) 0000-0000</p>
          <p><strong>E-mail:</strong> contato@escritorio.com.br</p>
        </div>
      </section>

      <footer>
        <p>&copy; 2026 Nome do Escritório de Advocacia - Todos os direitos reservados.</p>
      </footer>
    </div>
  );
}
