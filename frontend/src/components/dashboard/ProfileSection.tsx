import { Mail, ShieldCheck, User as UserIcon } from "lucide-react";
import type { User } from "@/types/auth";

export function ProfileSection({ user }: { user: User }) {
  return (
    <div className="flex flex-col gap-4">
      <div className="rounded-2xl border border-border bg-card p-6">
        <div className="flex items-center gap-4 border-b border-border pb-5">
          <div className="flex size-14 shrink-0 items-center justify-center rounded-full bg-navy text-lg font-semibold text-white">
            {user.name
              .split(" ")
              .filter(Boolean)
              .slice(0, 2)
              .map((part) => part[0]?.toUpperCase())
              .join("")}
          </div>
          <div>
            <p className="text-lg font-semibold text-foreground">{user.name}</p>
            <p className="text-sm text-foreground-muted">{user.email}</p>
          </div>
        </div>

        <dl className="mt-5 flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <div className="flex size-9 items-center justify-center rounded-lg bg-navy/10 text-navy">
              <UserIcon size={16} />
            </div>
            <div>
              <dt className="text-xs text-foreground-muted">Full name</dt>
              <dd className="text-sm font-medium text-foreground">{user.name}</dd>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex size-9 items-center justify-center rounded-lg bg-emerald/10 text-emerald">
              <Mail size={16} />
            </div>
            <div>
              <dt className="text-xs text-foreground-muted">Email address</dt>
              <dd className="text-sm font-medium text-foreground">{user.email}</dd>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex size-9 items-center justify-center rounded-lg bg-gold/15 text-gold">
              <ShieldCheck size={16} />
            </div>
            <div>
              <dt className="text-xs text-foreground-muted">Account status</dt>
              <dd className="text-sm font-medium text-foreground">Verified</dd>
            </div>
          </div>
        </dl>
      </div>

      <p className="text-xs text-foreground-muted">
        Need to update your name or email? Contact support to change your account details.
      </p>
    </div>
  );
}
