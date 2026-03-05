import { useEffect, useState } from 'react';

interface Props {
  currentLang: string;
  currentPath: string;
}

export default function LangToggle({ currentLang, currentPath }: Props) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const isEn = currentLang === 'en';

  function getTargetPath() {
    if (isEn) {
      // en → es: prefix /es
      return '/es' + (currentPath === '/' ? '' : currentPath);
    } else {
      // es → en: remove /es prefix
      const withoutEs = currentPath.replace(/^\/es/, '') || '/';
      return withoutEs;
    }
  }

  return (
    <a
      href={getTargetPath()}
      className="flex items-center gap-1.5 rounded-md border border-border bg-card px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
      title={isEn ? 'Cambiar a Español' : 'Switch to English'}
    >
      <span className={isEn ? 'text-foreground font-semibold' : ''}>EN</span>
      <span className="text-border">/</span>
      <span className={!isEn ? 'text-foreground font-semibold' : ''}>ES</span>
    </a>
  );
}
