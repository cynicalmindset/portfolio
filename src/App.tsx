import { lazy, Suspense, useState } from 'react';
import { PortfolioV6 } from './v6/Portfolio';

const PortfolioV3 = lazy(() => import('./v3').then(({ PortfolioApp }) => ({ default: PortfolioApp })));
const PortfolioV4 = lazy(() => import('./v4').then(({ StoryPortfolio }) => ({ default: StoryPortfolio })));

function App() {
  const [version, setVersion] = useState(() => new URLSearchParams(window.location.search).get('version'));

  if (version !== 'v3' && version !== 'v4') return <PortfolioV6 />;

  function switchArchive(nextVersion: 'v3' | 'v4') {
    const url = new URL(window.location.href);
    url.searchParams.set('version', nextVersion);
    window.history.replaceState(null, '', url);
    setVersion(nextVersion);
  }

  return (
    <Suspense fallback={<p role="status">Loading portfolio archive…</p>}>
      <a className="p6-return" href={window.location.pathname}>Back to V6</a>
      {version === 'v3'
        ? <PortfolioV3 onSwitchToV4={() => switchArchive('v4')} />
        : <PortfolioV4 onSwitchVersion={() => switchArchive('v3')} />}
    </Suspense>
  );
}

export default App;
