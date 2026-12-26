const root = document.documentElement;
document.querySelector<HTMLButtonElement>('#theme-toggle')?.addEventListener('click', () => {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.dataset.theme = next;
  try {
    localStorage.setItem('theme', next);
  } catch {
    /* storage blocked: theme still changes for this visit */
  }
});
export {};
