import React, { useEffect, useState } from 'react';
import { supabase, configured } from './supabase';

export default function App() {
  const [session, setSession] = useState(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [post, setPost] = useState('');
  const [posts, setPosts] = useState([]);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (!configured) return;

    supabase.auth.getSession().then(({ data }) =>
      setSession(data.session)
    );

    const { data } = supabase.auth.onAuthStateChange(
      (_event, session) => setSession(session)
    );

    return () => data.subscription.unsubscribe();
  }, []);

  async function loadPosts() {
    if (!configured) return;
    const { data, error } = await supabase
      .from('posts')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) setMessage(error.message);
    else setPosts(data || []);
  }

  useEffect(() => {
    if (session) loadPosts();
  }, [session]);

  async function register() {
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { full_name: name } }
    });
    setMessage(error ? error.message : 'Check your email to verify your account.');
  }

  async function login() {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password
    });
    setMessage(error ? error.message : 'Welcome back!');
  }

  async function publish() {
    const { error } = await supabase.from('posts').insert({
      user_id: session.user.id,
      content: post
    });

    setMessage(error ? error.message : 'Post published!');
    if (!error) {
      setPost('');
      loadPosts();
    }
  }

  if (!configured) return <h2>Supabase connection is not configured yet.</h2>;

  return (
    <main>
      <h1>MASIFA <span>ALUMNI</span></h1>
      <p>Masifa Community Grammar School Alumni</p>

      {!session ? (
        <section>
          <h2>Join Our Alumni Community</h2>
          <input placeholder="Full name" value={name}
            onChange={e => setName(e.target.value)} />
          <input placeholder="Email" value={email}
            onChange={e => setEmail(e.target.value)} />
          <input type="password" placeholder="Password"
            value={password} onChange={e => setPassword(e.target.value)} />
          <button onClick={register}>Create Account</button>
          <button onClick={login}>Log In</button>
        </section>
      ) : (
        <section>
          <h2>Welcome to the community!</h2>
          <button onClick={() => supabase.auth.signOut()}>Log Out</button>
          <h3>Share an update</h3>
          <textarea value={post}
            onChange={e => setPost(e.target.value)}
            placeholder="Write something..." />
          <button onClick={publish}>Publish</button>
          <h2>Community Posts</h2>
          {posts.map(item => <article key={item.id}>{item.content}</article>)}
        </section>
      )}

      <p>{message}</p>
    </main>
  );
}

