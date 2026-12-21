'use client';

import { useState } from 'react';

export default function AdminLogin() {
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  async function submit(e) {
    e.preventDefault();
    setLoading(true);
    setError('');
    const form = new FormData(e.currentTarget);
    const res = await fetch('/api/admin/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: form.get('username'), password: form.get('password') }),
    });
    if (res.ok) window.location.href = '/admin';
    else setError((await res.json()).error || 'Login failed.');
    setLoading(false);
  }
  return (
    <main className="admin-login"><form className="admin-login-card" onSubmit={submit}>
      <p className="eyebrow">Team access</p>
      <h1>Admin login</h1>
      <label>Username<input name="username" autoComplete="username" required /></label>
      <label>Password<input name="password" type="password" autoComplete="current-password" required /></label>
      {error && <p role="alert" className="field-error">{error}</p>}
      <button className="btn btn-dark" disabled={loading}>{loading ? 'Signing in...' : 'Sign in'}</button>
    </form></main>
  );
}
