import { profile } from '../data';
import contributions from './contributions.json';
import { GitMerge, GitPullRequest, GitPullRequestClosed } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

export function OpenSource() {
  return (
    <section id="open-source" aria-labelledby="p6-open-source">
      <div className="p6-section-heading">
        <h2 id="p6-open-source">Open source</h2>
        <a href={`https://github.com/pulls?q=is%3Apr+author%3A${profile.githubHandle}`} className="p6-label p6-icon-link"><FaGithub aria-hidden="true" />All pull requests</a>
      </div>
      <div className="p6-orgs">
        {contributions.map(({ owner, name, pulls }) => (
          <details className="p6-org" key={owner}>
            <summary>
              <span className="p6-org-logo" aria-hidden="true">
                {name.slice(0, 2).toUpperCase()}
                <img src={`https://github.com/${owner}.png?size=96`} alt="" width="44" height="44" loading="lazy"
                  onError={(event) => { event.currentTarget.hidden = true; }} />
              </span>
              <strong>{name}</strong>
              <span className="p6-org-toggle" aria-hidden="true" />
            </summary>
            <ul>
              {pulls.map(({ status, title, url }) => (
                <li key={url}>
                  <a href={url}>{title}</a>
                  <span className="p6-label p6-icon-link">
                    {status === 'Merged' ? <GitMerge aria-hidden="true" /> :
                      status === 'Closed' ? <GitPullRequestClosed aria-hidden="true" /> : <GitPullRequest aria-hidden="true" />}
                    <span>{status} · {url.split('/').slice(3, 5).join('/')} #{url.split('/').at(-1)}</span>
                  </span>
                </li>
              ))}
            </ul>
          </details>
        ))}
      </div>
    </section>
  );
}
