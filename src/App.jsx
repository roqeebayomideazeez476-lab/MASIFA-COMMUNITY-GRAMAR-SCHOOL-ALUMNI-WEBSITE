import React, { useState } from 'react';

export default function App() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  return (
    <main>
      <header>
        <h1>MASIFA <span>ALUMNI</span></h1>
        <p>MASIFA COMMUNITY GRAMMAR SCHOOL</p>
      </header>

      <section className="hero">
        <h2>Reconnect. Share. Belong.</h2>
        <p>Welcome to our alumni community. Connect with old classmates and make new memories.</p>
      </section>

      <section className="panel">
        <h2>Join Our Alumni Community</h2>
        <input placeholder="Full name" value={name}
          onChange={e => setName(e.target.value)} />
        <input placeholder="Email address" type="email" value={email}
          onChange={e => setEmail(e.target.value)} />
        <button onClick={() => alert('Welcome ' + name + '! Registration setup is coming next.')}>
          Join the Community
        </button>
      </section>

      <footer>© 2026 Masifa Community Grammar School Alumni</footer>
    </main>
  );
}
