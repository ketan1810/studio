import { CircleDollarSign } from 'lucide-react';

export function Logo({ className }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 font-semibold text-foreground ${className}`}>
      <CircleDollarSign className="h-8 w-8 text-primary" />
      <span className="text-2xl font-bold">SpendSavvy</span>
    </div>
  );
}
