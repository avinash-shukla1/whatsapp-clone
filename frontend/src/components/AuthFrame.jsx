export default function AuthFrame({step, title, description, children}) {
  return (
    <main className="auth-layout">
      <div className="auth-intro">
        <a className="chat-brand" href="/" aria-label="WhatsApp Clone home">
          <span className="chat-mark" aria-hidden="true">↗</span> WhatsApp Clone
        </a>
        <div>
          <span className="chat-eyebrow">Portfolio project · 01</span>
          <p className="auth-headline">Good chats.<br /><em>Simple by design.</em></p>
          <p className="auth-intro-copy">A messaging app built with React, Express, MongoDB and Socket.IO.</p>
        </div>
        <p className="auth-caption">Independent project. Not affiliated with WhatsApp.</p>
      </div>
      <div className="auth-workspace">
        <section className="auth-card" aria-labelledby="auth-title">
          <p className="chat-eyebrow">{step}</p>
          <h1 id="auth-title">{title}</h1>
          <p className="auth-description">{description}</p>
          {children}
        </section>
      </div>
    </main>
  );
}
