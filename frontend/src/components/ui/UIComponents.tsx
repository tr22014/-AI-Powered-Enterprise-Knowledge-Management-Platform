import React from 'react';

// --- PageHeader ---
export function PageHeader({
  badge,
  title,
  subtitle,
  children,
}: {
  badge?: string;
  title: string;
  subtitle?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
      <div>
        {badge && (
          <div className="inline-flex items-center gap-1.5 bg-[#F19A40]/15 rounded-md px-2.5 py-1 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#F19A40]" />
            <span className="text-[11px] font-bold text-[#F19A40] tracking-wider uppercase">
              {badge}
            </span>
          </div>
        )}
        <h1 className="font-display font-extrabold text-2xl md:text-3xl text-[#0F2749] tracking-tight mb-1">
          {title}
        </h1>
        {subtitle && (
          <p className="text-xs md:text-sm text-[#64748B] max-w-2xl leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
      {children && <div className="flex items-center gap-3 shrink-0">{children}</div>}
    </div>
  );
}

// --- Section Header ---
export function SectionHeader({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-4 mb-5">
      <div className="flex items-center gap-3 flex-1">
        <h2 className="font-display font-bold text-lg text-[#0F2749]">{title}</h2>
        <div className="flex-1 h-[1px] bg-[#E2E8F0]" />
      </div>
      {children}
    </div>
  );
}

// --- Labels & Hints ---
export function FormLabel({ children, required }: { children: React.ReactNode; required?: boolean }) {
  return (
    <label className="block text-xs font-semibold text-[#1E293B] mb-1.5">
      {children}
      {required && <span className="text-[#ef4444] ml-1">*</span>}
    </label>
  );
}

export function FormHint({ children, error, success }: { children: React.ReactNode; error?: boolean; success?: boolean }) {
  return (
    <p
      className={`text-[11px] mt-1.5 ${
        error ? 'text-[#ef4444]' : success ? 'text-[#22c55e]' : 'text-[#94a3b8]'
      }`}
    >
      {children}
    </p>
  );
}

// --- Button Primitive ---
export function Btn({
  children,
  variant = 'primary',
  size = 'md',
  disabled,
  onClick,
  type = 'button',
  icon,
  className = '',
  ...props
}: {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'accent' | 'ghost' | 'ghost-orange' | 'danger' | 'danger-outline';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  type?: 'button' | 'submit' | 'reset';
  icon?: React.ReactNode;
  className?: string;
  [key: string]: any;
}) {
  const base = 'inline-flex items-center justify-center gap-2 rounded-[10px] font-body font-semibold transition-all duration-150 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer active:scale-[0.98]';

  const sizes = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-4 py-2.5 text-xs',
    lg: 'px-6 py-3 text-sm',
  };

  const variants = {
    primary: 'bg-[#0F2749] text-white hover:bg-[#1a3a6e] shadow-sm',
    secondary: 'bg-white border-[1.5px] border-[#0F2749] text-[#0F2749] hover:bg-[#0F2749]/5',
    accent: 'bg-[#F19A40] text-[#0F2749] hover:bg-[#d4832a] hover:text-white shadow-sm',
    ghost: 'bg-transparent text-[#0F2749] hover:bg-[#0F2749]/5',
    'ghost-orange': 'bg-transparent text-[#F19A40] hover:bg-[#F19A40]/10',
    danger: 'bg-[#ef4444] text-white hover:bg-[#dc2626] shadow-sm',
    'danger-outline': 'bg-white border-[1.5px] border-[#ef4444] text-[#ef4444] hover:bg-[#ef4444]/5',
  };

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`${base} ${sizes[size]} ${variants[variant]} ${className}`}
      {...props}
    >
      {icon}
      {children}
    </button>
  );
}

// --- Badge Primitive ---
export function Badge({
  children,
  color = 'navy',
  dot = false,
  title,
  className = '',
}: {
  children: React.ReactNode;
  color?: 'navy' | 'orange' | 'success' | 'warning' | 'error' | 'info' | 'neutral';
  dot?: boolean;
  title?: string;
  className?: string;
}) {
  const colors = {
    navy: { bg: 'bg-[#0F2749]/10', text: 'text-[#0F2749]', dot: 'bg-[#0F2749]' },
    orange: { bg: 'bg-[#F19A40]/15', text: 'text-[#b8640a]', dot: 'bg-[#F19A40]' },
    success: { bg: 'bg-[#22c55e]/12', text: 'text-[#16a34a]', dot: 'bg-[#16a34a]' },
    warning: { bg: 'bg-[#f59e0b]/12', text: 'text-[#b45309]', dot: 'bg-[#b45309]' },
    error: { bg: 'bg-[#ef4444]/12', text: 'text-[#dc2626]', dot: 'bg-[#dc2626]' },
    info: { bg: 'bg-[#3b82f6]/12', text: 'text-[#2563eb]', dot: 'bg-[#2563eb]' },
    neutral: { bg: 'bg-[#64748B]/10', text: 'text-[#64748B]', dot: 'bg-[#64748B]' },
  };

  const c = colors[color] || colors.neutral;

  return (
    <span
      title={title}
      className={`inline-flex items-center gap-1.5 ${c.bg} ${c.text} rounded-md px-2.5 py-1 text-[11px] font-semibold tracking-wide ${className}`}
    >
      {dot && <span className={`w-1.5 h-1.5 rounded-full ${c.dot} shrink-0`} />}
      {children}
    </span>
  );
}

// --- Tag Primitive ---
export function Tag({ children, active, onClick }: { children: React.ReactNode; active?: boolean; onClick?: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center rounded-md px-2.5 py-1 text-xs font-medium transition-all ${
        active
          ? 'bg-[#0F2749] text-white border border-[#0F2749]'
          : 'bg-[#F5F7FA] text-[#64748B] border border-[#E2E8F0] hover:border-[#0F2749]/30 hover:text-[#0F2749]'
      }`}
    >
      {children}
    </button>
  );
}

// --- Input Primitive ---
export function Input({
  placeholder,
  value,
  onChange,
  type = 'text',
  error,
  success,
  iconLeft,
  className = '',
  ...props
}: {
  placeholder?: string;
  value?: string | number;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  type?: string;
  error?: boolean;
  success?: boolean;
  iconLeft?: React.ReactNode;
  className?: string;
  [key: string]: any;
}) {
  const border = error
    ? 'border-[#ef4444]'
    : success
    ? 'border-[#22c55e]'
    : 'border-[#E2E8F0] focus:border-[#0F2749]';

  return (
    <div className="relative w-full">
      {iconLeft && (
        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[#94a3b8]">
          {iconLeft}
        </div>
      )}
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={`w-full ${
          iconLeft ? 'pl-9 pr-3' : 'px-3'
        } py-2.5 border-[1.5px] ${border} rounded-[10px] text-xs font-body text-[#1E293B] bg-white outline-none transition-all placeholder:text-[#94a3b8] focus:ring-2 focus:ring-[#0F2749]/10 ${className}`}
        {...props}
      />
    </div>
  );
}

// --- Select Primitive ---
export function Select({
  children,
  value,
  onChange,
  className = '',
  ...props
}: {
  children: React.ReactNode;
  value?: string | number;
  onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  className?: string;
  [key: string]: any;
}) {
  return (
    <select
      value={value}
      onChange={onChange}
      className={`w-full px-3 py-2.5 border-[1.5px] border-[#E2E8F0] focus:border-[#0F2749] rounded-[10px] text-xs font-body text-[#1E293B] bg-white outline-none transition-all focus:ring-2 focus:ring-[#0F2749]/10 ${className}`}
      {...props}
    >
      {children}
    </select>
  );
}

// --- Card Primitive ---
export function Card({
  title,
  badge,
  desc,
  footer,
  accentTop = false,
  children,
  className = '',
}: {
  title?: React.ReactNode;
  badge?: React.ReactNode;
  desc?: React.ReactNode;
  footer?: React.ReactNode;
  accentTop?: boolean;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`bg-white rounded-[14px] border border-[#E2E8F0] shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden flex flex-col justify-between ${className}`}
    >
      {accentTop && <div className="h-1 bg-[#F19A40]" />}
      <div className="p-5 flex-1">
        {(title || badge) && (
          <div className="flex items-start justify-between gap-3 mb-2">
            {title && (
              <div className="font-display font-bold text-sm text-[#0F2749]">
                {title}
              </div>
            )}
            {badge && <div>{badge}</div>}
          </div>
        )}
        {desc && (
          <p className="text-xs text-[#64748B] leading-relaxed mb-3">{desc}</p>
        )}
        {children}
      </div>
      {footer && (
        <div className="px-5 py-3 border-t border-[#f1f5f9] bg-[#fafbfc] flex items-center justify-end gap-2">
          {footer}
        </div>
      )}
    </div>
  );
}

// --- StatCard Primitive ---
export function StatCard({
  label,
  value,
  trend,
  trendUp,
  icon,
}: {
  label: string;
  value: string | number;
  trend?: string;
  trendUp?: boolean;
  icon?: React.ReactNode;
}) {
  return (
    <div className="bg-white rounded-[14px] border border-[#E2E8F0] p-4 shadow-sm hover:shadow-md transition-all">
      <div className="flex items-center justify-between gap-2 mb-2">
        <span className="text-xs font-medium text-[#64748B]">{label}</span>
        {icon && <div className="text-[#F19A40] p-1.5 rounded-lg bg-[#F19A40]/10">{icon}</div>}
      </div>
      <div className="font-display font-extrabold text-2xl text-[#0F2749] mb-1">
        {value}
      </div>
      {trend && (
        <div
          className={`text-[11px] font-semibold flex items-center gap-1 ${
            trendUp ? 'text-[#22c55e]' : 'text-[#ef4444]'
          }`}
        >
          <span>{trendUp ? '▲' : '▼'}</span> {trend}
        </div>
      )}
    </div>
  );
}

// --- Alert Primitive ---
export function Alert({
  type = 'info',
  title,
  msg,
}: {
  type?: 'success' | 'error' | 'warning' | 'info';
  title: string;
  msg: string;
}) {
  const cfg = {
    success: { bg: 'bg-[#22c55e]/10', border: 'border-[#22c55e]', icon: '✓', color: 'text-[#16a34a]' },
    error: { bg: 'bg-[#ef4444]/10', border: 'border-[#ef4444]', icon: '✕', color: 'text-[#dc2626]' },
    warning: { bg: 'bg-[#f59e0b]/10', border: 'border-[#f59e0b]', icon: '!', color: 'text-[#b45309]' },
    info: { bg: 'bg-[#3b82f6]/10', border: 'border-[#3b82f6]', icon: 'i', color: 'text-[#2563eb]' },
  }[type];

  return (
    <div
      className={`${cfg.bg} border-l-4 ${cfg.border} rounded-r-lg p-3.5 flex gap-3 items-start my-2`}
    >
      <div
        className={`w-5 h-5 rounded-full ${cfg.border.replace('border-', 'bg-')} text-white flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5`}
      >
        {cfg.icon}
      </div>
      <div>
        <div className={`font-semibold text-xs ${cfg.color} mb-0.5`}>{title}</div>
        <div className="text-xs text-[#64748B] leading-normal">{msg}</div>
      </div>
    </div>
  );
}

// --- Avatar Primitive ---
export function Avatar({
  name,
  size = 'md',
  online,
}: {
  name: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  online?: boolean;
}) {
  const initials = name
    ? name
        .split(' ')
        .map((n) => n[0])
        .join('')
        .slice(0, 2)
        .toUpperCase()
    : 'U';

  const sizes = {
    xs: 'w-6 h-6 text-[10px]',
    sm: 'w-8 h-8 text-xs',
    md: 'w-10 h-10 text-xs',
    lg: 'w-12 h-12 text-sm',
    xl: 'w-16 h-16 text-lg',
  };

  return (
    <div className="relative inline-flex shrink-0">
      <div
        className={`${sizes[size]} rounded-full bg-[#0F2749] text-white flex items-center justify-center font-display font-bold shadow-sm`}
      >
        {initials}
      </div>
      {online !== undefined && (
        <span
          className={`absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2 border-white ${
            online ? 'bg-[#22c55e]' : 'bg-[#94a3b8]'
          }`}
        />
      )}
    </div>
  );
}

// --- ProgressBar Primitive ---
export function ProgressBar({ label, value, color = 'navy' }: { label: string; value: number; color?: 'navy' | 'orange' | 'success' }) {
  const bgColors = {
    navy: 'bg-[#0F2749]',
    orange: 'bg-[#F19A40]',
    success: 'bg-[#22c55e]',
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-1 text-xs">
        <span className="font-medium text-[#1E293B]">{label}</span>
        <span className="font-bold text-[#0F2749]">{value}%</span>
      </div>
      <div className="h-1.5 bg-[#E2E8F0] rounded-full overflow-hidden">
        <div
          className={`h-full ${bgColors[color]} rounded-full transition-all duration-500`}
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}
