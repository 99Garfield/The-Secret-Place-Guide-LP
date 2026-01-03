import { ReactNode } from 'react';

interface SocialIconButtonProps {
  href: string;
  icon: ReactNode;
  label: string;
  followers?: string;
}

export default function SocialIconButton({ href, icon, label, followers }: SocialIconButtonProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col items-center gap-2 p-4 rounded-xl bg-slate-900/50 hover:bg-slate-800/50 transition-all duration-200 border border-slate-700/50 hover:border-amber-500/50 hover:shadow-lg hover:shadow-amber-500/10 min-h-[44px]"
      aria-label={label}
    >
      <div className="text-slate-400 group-hover:text-amber-500 transition-colors duration-200">
        {icon}
      </div>
      <div className="text-center">
        <div className="text-sm font-medium text-slate-200">{label}</div>
        {followers && (
          <div className="text-xs text-slate-400">{followers}</div>
        )}
      </div>
    </a>
  );
}

