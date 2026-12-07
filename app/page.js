'use client';
import { useEffect, useState } from 'react';
import Portfolio from './portfolio/Portfolio';

// The page uses the visitor's clock and screen size, so it draws in the browser.
export default function Home() {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  return ready ? <Portfolio /> : <h1 style={{ margin: 0, minHeight: '100vh', display: 'flex', alignItems: 'center', padding: '0 8%', color: '#f2f2f2', fontWeight: 500 }}>Rahul Teja, Software Engineer</h1>;
}
