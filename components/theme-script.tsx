export function ThemeScript() {
  const script = `(() => {
    const saved = localStorage.getItem('theme');
    const root = document.documentElement;
    const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
    const theme = saved || (prefersLight ? 'light' : 'dark');
    root.dataset.theme = theme;
  })();`;

  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
