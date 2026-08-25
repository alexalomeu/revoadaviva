const PHONE = "553397086269";

const whatsapp = (message: string) =>
  `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`;

const benefits = [
  ["24h", "Pronto atendimento", "24 horas, 7 dias por semana"],
  ["+", "Diversas especialidades", "Cuidado para adultos e crianças"],
  ["02", "Consultas com psicólogo", "Duas consultas por mês"],
  ["90", "Consulta com nutricionista", "Uma consulta a cada 90 dias"],
  ["%", "Clube de descontos", "Benefícios em todo o Brasil"],
  ["00", "Sem carência", "Acesso sem tempo de espera"],
  ["R$", "Sem coparticipação", "Sem taxa por consulta"],
];

const adultSpecialties = [
  "Clínico Geral", "Clínico da Família", "Cardiologia", "Dermatologia",
  "Endocrinologia", "Geriatria", "Ginecologia", "Neurologia", "Ortopedia",
  "Otorrinolaringologia", "Psiquiatria", "Urologia", "Traumatologia",
];

const childSpecialties = [
  "Ortopedia", "Traumatologia", "Dermatologia", "Urologia",
  "Otorrinolaringologia", "Nutrição", "Ginecologia", "Neurologia",
  "Cardiologia", "Psicologia (TEA)",
];

const faqs = [
  ["Preciso ser da mesma família para contratar?", "Não. A proposta da Revoada Viva é permitir que pessoas compartilhem o acesso ao cuidado. O Duo é para duas pessoas e o Trio para três pessoas, independentemente de serem da mesma família."],
  ["Existe carência?", "Não."],
  ["Existe taxa por consulta?", "Não. O serviço é apresentado sem coparticipação ou taxa por consulta."],
  ["Quantas consultas com psicólogo estão incluídas?", "São 2 consultas com psicólogo por mês."],
  ["Existe atendimento 24 horas?", "Sim. Há pronto atendimento 24 horas, 7 dias por semana."],
  ["Posso incluir mais de 3 pessoas?", "Sim. Entre em contato com a Revoada Viva para consultar outras opções e valores."],
];

function Brand({ inverse = false }: { inverse?: boolean }) {
  return (
    <a className={`brand${inverse ? " brand-inverse" : ""}`} href="#inicio" aria-label="Revoada Viva — início">
      <span className="brand-mark" aria-hidden="true"><span>⌁⌁⌁</span><i /></span>
      <span className="brand-name"><strong>REVOADA</strong><small>VIVA</small></span>
    </a>
  );
}

function Navigation() {
  const links = [
    ["Como funciona", "#como-funciona"], ["Benefícios", "#beneficios"],
    ["Especialidades", "#especialidades"], ["Planos", "#planos"], ["Dúvidas", "#duvidas"],
  ];
  return (
    <>
      <nav className="desktop-nav" aria-label="Navegação principal">
        {links.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
        <a className="button button-small button-primary" href="#planos">Quero conhecer</a>
      </nav>
      <details className="mobile-menu">
        <summary aria-label="Abrir menu de navegação"><span /><span /><span /></summary>
        <nav aria-label="Navegação para celular">
          {links.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
          <a className="button button-primary" href="#planos">Quero conhecer</a>
        </nav>
      </details>
    </>
  );
}

export default function Home() {
  return (
    <main id="inicio">
      <header className="site-header">
        <div className="shell header-inner"><Brand /><Navigation /></div>
      </header>

      <section className="hero section" aria-labelledby="hero-title">
        <div className="shell hero-grid">
          <div className="hero-copy">
            <p className="eyebrow"><span /> Saúde para viver junto</p>
            <h1 id="hero-title">Cuidar de você fica mais leve quando a gente cuida junto.</h1>
            <p className="hero-lead">A Revoada Viva nasceu para tornar o cuidado com a saúde mais acessível — com atenção especial à saúde emocional e ao acesso à psicologia.</p>
            <div className="hero-note"><i aria-hidden="true">02</i> Planos a partir de 2 pessoas.</div>
            <div className="button-row">
              <a className="button button-primary" href="#planos">Conheça os planos</a>
              <a className="button button-ghost" href={whatsapp("Olá! Quero conhecer a Revoada Viva.")} target="_blank" rel="noreferrer">Falar pelo WhatsApp <span aria-hidden="true">↗</span></a>
            </div>
          </div>
          <figure className="hero-visual">
            <div className="sun-disc" aria-hidden="true" />
            <img src="https://images.pexels.com/photos/3776868/pexels-photo-3776868.jpeg?auto=compress&dpr=1&h=1000&w=1400" alt="Grupo de amigos sorrindo junto ao ar livre, sob a luz do sol" width="1400" height="1000" fetchPriority="high" />
            <figcaption><span aria-hidden="true">⌁⌁⌁</span><strong>Você escolhe</strong><small>quem cuida com você.</small></figcaption>
          </figure>
        </div>
      </section>

      <section className="purpose section" id="proposito" aria-labelledby="purpose-title">
        <div className="shell purpose-grid">
          <div><p className="section-kicker">Nosso propósito</p><h2 id="purpose-title">Mais do que ter acesso à saúde.<br /><em>Queremos ampliar o acesso ao cuidado.</em></h2></div>
          <div className="purpose-copy">
            <p>A Revoada Viva nasceu de uma ideia simples: cuidar da saúde não deveria ser algo distante ou complicado.</p>
            <p>E quando falamos em saúde, falamos também sobre saúde emocional.</p>
            <p>Por isso, um dos nossos principais objetivos é ajudar mais pessoas a terem acesso à psicologia e incorporarem o cuidado com a mente à rotina — não apenas quando algo está errado, mas como parte de uma vida com mais equilíbrio e bem-estar.</p>
            <div className="psychology-highlight"><span>02</span><p><strong>consultas com psicólogo</strong><br />por mês.</p></div>
          </div>
        </div>
      </section>

      <section className="together section" id="juntos" aria-labelledby="together-title">
        <div className="shell together-grid">
          <div className="together-art" aria-hidden="true">
            <div className="orbit orbit-one" /><div className="orbit orbit-two" />
            <span className="flight flight-one">⌁</span><span className="flight flight-two">⌁</span><span className="flight flight-three">⌁</span>
            <p>Juntos,<br /><em>voamos mais longe.</em></p>
          </div>
          <div className="together-copy">
            <p className="section-kicker">A partir de duas pessoas</p>
            <h2 id="together-title">Por que a Revoada começa com duas pessoas?</h2>
            <p>Porque acreditamos que o cuidado também pode ser compartilhado.</p>
            <p>Na Revoada Viva, nossos planos começam a partir de duas pessoas. Mas isso não significa que vocês precisam ser da mesma família.</p>
            <div className="tags" aria-label="Exemplos de pessoas que podem compartilhar o plano">
              {['Amigos', 'Casais', 'Irmãos', 'Mãe e filha', 'Pai e filho', 'Familiares', 'Pessoas que escolheram cuidar juntas'].map((tag) => <span key={tag}>{tag}</span>)}
            </div>
            <p className="closing-line">Você escolhe com quem quer compartilhar esse cuidado.</p>
          </div>
        </div>
      </section>

      <section className="benefits section" id="beneficios" aria-labelledby="benefits-title">
        <div className="shell">
          <div className="section-heading"><div><p className="section-kicker">Benefícios</p><h2 id="benefits-title">Cuidado que cabe<br />na vida real.</h2></div><p>Um conjunto de benefícios pensado para facilitar o acesso ao cuidado — sem complicação, sem carência e sem taxa por consulta.</p></div>
          <div className="benefit-list">
            {benefits.map(([number, title, text], index) => (
              <article className={index === 2 ? "benefit-item benefit-featured" : "benefit-item"} key={title}>
                <span aria-hidden="true">{number}</span><div><h3>{title}</h3><p>{text}</p></div><i aria-hidden="true">↗</i>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="specialties section" id="especialidades" aria-labelledby="specialties-title">
        <div className="shell">
          <div className="specialty-heading"><p className="section-kicker">Especialidades</p><h2 id="specialties-title">Cuidado para diferentes fases da vida.</h2><p>Especialidades para adultos e crianças.</p></div>
          <div className="specialty-grid">
            <article className="specialty-column adult-column">
              <header><span>01</span><div><p>Atendimento</p><h3>Adultos</h3></div></header>
              <ul>{adultSpecialties.map((item) => <li key={item}>{item}</li>)}</ul>
            </article>
            <article className="specialty-column child-column">
              <header><span>02</span><div><p>Atendimento</p><h3>Infantil</h3></div></header>
              <ul>{childSpecialties.map((item) => <li key={item}>{item}</li>)}</ul>
            </article>
          </div>
          <p className="availability">A disponibilidade pode variar de acordo com a especialidade e a plataforma.</p>
        </div>
      </section>

      <section className="plans section" id="planos" aria-labelledby="plans-title">
        <div className="shell">
          <div className="plans-heading"><p className="section-kicker">Planos</p><h2 id="plans-title">Escolha com quem você quer cuidar.</h2><p>Você não precisa ser da mesma família. Só precisa escolher quem vai voar com você.</p></div>
          <div className="plan-grid">
            <article className="plan-card">
              <div className="plan-top"><p>Revoada</p><h3>Duo</h3><span>Para 2 pessoas</span></div>
              <div className="price"><sup>R$</sup><strong>64,90</strong><small>/mês</small></div>
              <ul><li>12 especialidades</li><li>2 consultas com psicólogo por mês</li><li>Sem taxa por consulta</li><li>Pronto atendimento 24h, 7 dias por semana</li></ul>
              <a className="button button-primary" href={whatsapp("Olá! Quero contratar o Revoada Duo para 2 pessoas.")} target="_blank" rel="noreferrer">Quero o Revoada Duo <span aria-hidden="true">↗</span></a>
            </article>
            <article className="plan-card">
              <div className="plan-top"><p>Revoada</p><h3>Trio</h3><span>Para 3 pessoas</span></div>
              <div className="price"><sup>R$</sup><strong>95,90</strong><small>/mês</small></div>
              <ul><li>12 especialidades</li><li>2 consultas com psicólogo por mês</li><li>Sem taxa por consulta</li><li>Pronto atendimento 24h, 7 dias por semana</li></ul>
              <a className="button button-primary" href={whatsapp("Olá! Quero contratar o Revoada Trio para 3 pessoas.")} target="_blank" rel="noreferrer">Quero o Revoada Trio <span aria-hidden="true">↗</span></a>
            </article>
          </div>
          <div className="more-plans"><div><p>Precisa incluir mais pessoas?</p><h3>Quer cuidar de mais pessoas?</h3><span>Temos opções para grupos maiores. Fale com a gente para consultar valores e encontrar a melhor composição.</span></div><a className="button button-gold" href={whatsapp("Olá! Preciso incluir mais pessoas e quero consultar outros planos da Revoada Viva.")} target="_blank" rel="noreferrer">Consultar outros planos</a></div>
        </div>
      </section>

      <section className="how section" id="como-funciona" aria-labelledby="how-title">
        <div className="shell">
          <div className="how-heading"><p className="section-kicker">Como funciona</p><h2 id="how-title">Começar é simples.</h2></div>
          <ol className="steps">
            <li><span>01</span><i aria-hidden="true">⌁</i><h3>Escolha seu plano</h3><p>Duo para 2 pessoas ou Trio para 3 pessoas.</p></li>
            <li><span>02</span><i aria-hidden="true">⌁</i><h3>Escolha quem vai com você</h3><p>Não precisa ser familiar.</p></li>
            <li><span>03</span><i aria-hidden="true">⌁</i><h3>Comecem a cuidar juntos</h3><p>Acesse os benefícios e serviços disponíveis.</p></li>
          </ol>
        </div>
      </section>

      <section className="mind section" aria-labelledby="mind-title">
        <div className="mind-orbit mind-orbit-one" aria-hidden="true" /><div className="mind-orbit mind-orbit-two" aria-hidden="true" />
        <div className="shell mind-grid">
          <div><p className="section-kicker">Saúde emocional</p><h2 id="mind-title">Cuidar da mente também é cuidar da vida.</h2></div>
          <div><p>A psicologia não deveria ser um cuidado reservado apenas aos momentos difíceis.</p><p>Queremos ajudar a tornar o acompanhamento psicológico mais acessível e presente na rotina das pessoas.</p><strong>2 consultas com psicólogo por mês.</strong><a className="button button-gold" href={whatsapp("Olá! Quero cuidar de mim com a Revoada Viva.")} target="_blank" rel="noreferrer">Quero cuidar de mim <span aria-hidden="true">↗</span></a></div>
        </div>
      </section>

      <section className="faq section" id="duvidas" aria-labelledby="faq-title">
        <div className="shell faq-grid">
          <div className="faq-intro"><p className="section-kicker">Dúvidas frequentes</p><h2 id="faq-title">Antes de voar,<br />talvez você queira saber.</h2><p>Reunimos as respostas mais importantes para você escolher com tranquilidade.</p></div>
          <div className="accordion">
            {faqs.map(([question, answer], index) => <details key={question}><summary><span>{String(index + 1).padStart(2, '0')}</span>{question}<i aria-hidden="true">+</i></summary><p>{answer}</p></details>)}
          </div>
        </div>
      </section>

      <section className="final-cta section" id="contato" aria-labelledby="final-title">
        <div className="shell final-inner"><div className="final-flight" aria-hidden="true">⌁⌁⌁</div><p>Saúde para viver junto.</p><h2 id="final-title">Quem você levaria nessa revoada?</h2><span>Escolha quem vai cuidar junto com você e dê o primeiro passo para uma rotina com mais acesso à saúde e bem-estar.</span><a className="button button-gold" href={whatsapp("Olá! Quero falar com a Revoada Viva.")} target="_blank" rel="noreferrer">Falar com a Revoada Viva <span aria-hidden="true">↗</span></a><a className="phone" href="tel:3397086269">33 9708-6269</a></div>
      </section>

      <footer className="site-footer">
        <div className="shell footer-grid"><div><Brand inverse /><p>Cuidado, conexão e acesso à saúde para viver junto.</p></div><nav aria-label="Links do rodapé"><a href="#planos">Planos</a><a href="#beneficios">Benefícios</a><a href="#especialidades">Especialidades</a><a href="#duvidas">Dúvidas</a><a href="#contato">Contato</a></nav><div className="footer-contact"><span>Instagram</span><a href={whatsapp("Olá! Quero falar com a Revoada Viva.")} target="_blank" rel="noreferrer">WhatsApp</a><span>Política de Privacidade</span><span>Termos de Uso</span></div></div>
        <div className="shell footer-bottom"><span>© 2026 Revoada Viva</span><span>Saúde para viver junto.</span></div>
      </footer>
    </main>
  );
}
