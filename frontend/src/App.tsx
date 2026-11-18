import { useEffect, useState } from 'react';

function App() {
  const [status, setStatus] = useState<'loading' | 'ok' | 'down'>('loading');

  useEffect(() => {
    fetch('/api/health')
      .then((response) => response.json())
      .then((body) => {
        if (body.ok === true) {
          setStatus('ok');
        } else {
          setStatus('down');
        }
      })
      .catch((error) => {
        console.error('Error fetching data:', error);
        setStatus('down');
      });
  }, []);

  return (
    <>
      <section id="center">
        <div>
          <h1>Guestbook coming soon</h1>
        </div>

        <div>
          <h2>Check API Health</h2>
          <p>API: {status}</p>
        </div>
      </section>

      <section id="next-steps">
        <div id="docs">
          <h2>Documentation</h2>
          <p>This is my first page</p>
        </div>
        <div id="social">
          <h2>Connect with Me</h2>
          <p>Join my community</p>
          <ul>
            <li>
              <a href="https://github.com/beparadox" target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
            </li>

            <li>
              <a href="https://x.com/bambep" target="_blank" rel="noopener noreferrer">
                X.com
              </a>
            </li>
          </ul>
        </div>
      </section>
    </>
  );
}

export default App;
