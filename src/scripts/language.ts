const link = document.querySelector<HTMLAnchorElement>('#language-toggle');

function syncHash(): void {
  if (link) link.hash = location.hash;
}

syncHash();
addEventListener('hashchange', syncHash);
export {};
