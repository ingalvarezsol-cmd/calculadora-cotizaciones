"use client";

import { Building2, User } from "lucide-react";

interface ClientInfoFormProps {
  clientName: string;
  companyName: string;
  date: string;
  onChange: (patch: Partial<{ clientName: string; companyName: string; date: string }>) => void;
}

export function ClientInfoForm({
  clientName,
  companyName,
  date,
  onChange,
}: ClientInfoFormProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <Field
        icon={<User className="size-4" />}
        label="Nombre del cliente"
        placeholder="Ej. María Rodríguez"
        value={clientName}
        onChange={(v) => onChange({ clientName: v })}
      />
      <Field
        icon={<Building2 className="size-4" />}
        label="Empresa"
        placeholder="Ej. Acme Corp."
        value={companyName}
        onChange={(v) => onChange({ companyName: v })}
      />
      <Field
        label="Fecha de emisión"
        type="date"
        value={date}
        onChange={(v) => onChange({ date: v })}
        className="sm:col-span-2"
      />
    </div>
  );
}

function Field({
  icon,
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  className = "",
}: {
  icon?: React.ReactNode;
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
  className?: string;
}) {
  return (
    <label className={`group relative block ${className}`}>
      <span className="mb-2 block text-xs font-medium uppercase tracking-[0.18em] text-foam-dim">
        {label}
      </span>
      <div className="glass relative flex items-center gap-3 rounded-2xl px-4 py-3 transition-all focus-within:border-cyan-neon/50 focus-within:shadow-[0_0_30px_-8px_rgba(34,211,238,0.5)]">
        {icon && <span className="text-cyan-neon">{icon}</span>}
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full bg-transparent text-base text-foam placeholder:text-foam-dim/50"
        />
      </div>
    </label>
  );
}
