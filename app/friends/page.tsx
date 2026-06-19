import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, HeartHandshake } from "lucide-react";
import { friendLinks } from "@/lib/friends";

export const metadata: Metadata = {
  title: "友链 | 猫猫冲按钮站",
  description: "看看其他按钮站",
};

export default function FriendsPage() {
  return (
    <div className="page-shell flex max-w-4xl flex-col gap-4">
      <section className="surface p-4 sm:p-5">
        <div className="flex items-center gap-3">
          <span className="flex size-10 items-center justify-center rounded-lg bg-primary/12 text-primary">
            <HeartHandshake className="size-5" aria-hidden="true" />
          </span>
          <div>
            <h1 className="text-lg font-semibold">友链</h1>
            <p className="mt-1 text-sm text-muted">看看其他按钮站</p>
          </div>
        </div>
      </section>

      <section className="grid gap-3 sm:grid-cols-2">
        {friendLinks.map((friend) => (
          <Link
            key={friend.id}
            href={friend.href}
            target="_blank"
            rel="noreferrer"
            className="surface motion-press group flex items-start justify-between gap-4 p-4 hover:border-primary/45 hover:bg-surface-raised"
          >
            <div className="min-w-0">
              <h2 className="truncate text-base font-semibold">{friend.name["zh-CN"]}</h2>
              <p className="mt-1 text-sm leading-6 text-muted">{friend.description["zh-CN"]}</p>
            </div>
            <ArrowUpRight className="mt-0.5 size-5 shrink-0 text-muted transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" aria-hidden="true" />
          </Link>
        ))}
      </section>
    </div>
  );
}