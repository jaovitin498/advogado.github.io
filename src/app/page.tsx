"use client"

import Image from "next/image";
import styles from "./style.module.css"

export default function Home() {
  return (
    <div className={styles.body}>
      <header>
        <nav>
          <h1>Nome do Escritório</h1>
          <div>
            <a href="#home">Início</a>
            <a href="#sobre">Sobre Nós</a>
            <a href="#areas">Áreas de Atuação</a>
            <a href="#equipe">Equipe</a>
            <a href="#artigos">Artigos</a>
            <a href="#contato">Contato</a>
          </div>
        </nav>
      </header>
      <main>
        <section id="home" className={styles.hero}>
          <h2>Excelência, ética e compromisso com o seu direito</h2>
          <p>Assessoria jurídica estratégica para pessoas físicas e jurídicas</p>
          <a href="#contato">Agende uma Consulta</a>
        </section>

        <section id="sobre" className={styles.sobre}>
          <div className={styles.sobreInner}>
            <div className={styles.sobreTexto}>
              <span className={styles.sectionLabel}>Quem Somos</span>
              <h2>Sobre o Escritório</h2>
              <p>
                Fundado com o propósito de oferecer soluções jurídicas eficazes,
                nosso escritório atua com foco na ética, transparência e excelência técnica.
                Cada caso é tratado com atenção singular, garantindo o melhor resultado
                para nossos clientes.
              </p>
            </div>
            <div className={styles.sobreImagem}>
              <Image
                src="/adv.jpeg"
                alt="Foto do nosso escritório"
                width={800}
                height={600}
              />
            </div>
          </div>
        </section>

        <section id="areas" className={styles.areas}>
          <div className={styles.areasInner}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionLabel}>Especialidades</span>
              <h2>Áreas de Atuação</h2>
              <div className={styles.sectionDivider}></div>
            </div>
            <div className={styles.areasGrid}>
              <div className={styles.areaCard}>
                <span className={styles.areaNumber}>01</span>
                <h3>Direito Civil</h3>
                <p>Contratos, responsabilidade civil e indenizações judiciais.</p>
              </div>
              <div className={styles.areaCard}>
                <span className={styles.areaNumber}>02</span>
                <h3>Direito Trabalhista</h3>
                <p>Reclamações trabalhistas, defesa empresarial e consultoria preventiva.</p>
              </div>
              <div className={styles.areaCard}>
                <span className={styles.areaNumber}>03</span>
                <h3>Direito Empresarial</h3>
                <p>Assessoria societária, contratos empresariais e compliance.</p>
              </div>
              <div className={styles.areaCard}>
                <span className={styles.areaNumber}>04</span>
                <h3>Direito Previdenciário</h3>
                <p>Aposentadorias, benefícios e revisões previdenciárias.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="equipe" className={styles.equipe}>
          <div className={styles.equipeInner}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionLabel}>Profissionais</span>
              <h2>Nossa Equipe</h2>
              <div className={styles.sectionDivider}></div>
            </div>
            <div className={styles.equipeGrid}>
              <div className={styles.membroCard}>
                <div className={styles.membroFoto}>
                  <Image
                    src="/profi.jpeg"
                    alt="Dr. Nome Sobrenome"
                    width={800}
                    height={600}
                  />
                </div>
                <h3>Dr. Nome Sobrenome</h3>
                <p>OAB/UF 00000</p>
              </div>
              <div className={styles.membroCard}>
                <div className={styles.membroFoto}>
                  <Image
                    src="/profi2.jpeg"
                    alt="Dra. Nome Sobrenome"
                    width={800}
                    height={600}
                  />
                </div>
                <h3>Dra. Nome Sobrenome</h3>
                <p>OAB/UF 00000</p>
              </div>
            </div>
          </div>
        </section>

        <section id="artigos" className={styles.artigos}>
          <div className={styles.artigosInner}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionLabel}>Publicações</span>
              <h2>Artigos e Notícias</h2>
              <div className={styles.sectionDivider}></div>
            </div>
            <article className={styles.artigoCard}>
              <h3>Título do Artigo Jurídico</h3>
              <p>Resumo breve do conteúdo do artigo jurídico publicado no blog.</p>
              <a href="#">Leia mais</a>
            </article>
          </div>
        </section>

        <section id="contato" className={styles.contato}>
          <div className={styles.contatoInner}>
            <form className={styles.contatoForm} action="#" method="post">
              <div className={styles.sectionHeader} style={{ textAlign: "left" }}>
                <span className={styles.sectionLabel}>Entre em Contato</span>
                <h2>Fale Conosco</h2>
                <div className={styles.sectionDivider} style={{ margin: "0" }}></div>
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="nome">Nome</label>
                <input type="text" id="nome" name="nome" placeholder="Seu nome completo" required />
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="email">E-mail</label>
                <input type="email" id="email" name="email" placeholder="seu@email.com" required />
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="telefone">Telefone</label>
                <input type="tel" id="telefone" name="telefone" placeholder="(00) 00000-0000" />
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="mensagem">Mensagem</label>
                <textarea id="mensagem" name="mensagem" placeholder="Descreva brevemente sua situação..." required></textarea>
              </div>
              <button type="submit" className={styles.sendButton}>Enviar Mensagem</button>
            </form>

            <div className={styles.infoContato}>
              <h3>Estamos à sua disposição</h3>
              <div className={styles.infoItem}>
                <span>Endereço</span>
                <span>Rua Exemplo, 123 — Centro</span>
              </div>
              <div className={styles.infoItem}>
                <span>Telefone</span>
                <span>(00) 0000-0000</span>
              </div>
              <div className={styles.infoItem}>
                <span>E-mail</span>
                <span>contato@escritorio.com.br</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <p>&copy; 2026 Nome do Escritório de Advocacia — Todos os direitos reservados.</p>
      </footer>

    </div>
  );
}
