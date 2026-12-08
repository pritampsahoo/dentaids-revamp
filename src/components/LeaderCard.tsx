"use client";

import { useState } from "react";
import Image from "next/image";
import type { LeaderMember } from "@/data/siteContent";

function getInitials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export default function LeaderCard({
  person,
  accentRole = false,
}: {
  person: LeaderMember;
  accentRole?: boolean;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-brand/50 hover:shadow-md">
      <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full border-2 border-teal-brand/25 bg-navy text-white">
        {!imgFailed && person.image ? (
          <Image
            src={person.image}
            alt={`${person.name}, ${person.role} at Global Dent Aids Pvt. Ltd.`}
            fill
            sizes="64px"
            onError={() => setImgFailed(true)}
            className="object-cover object-top"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-sm font-bold tracking-wider text-lime-brand">
            {getInitials(person.name)}
          </div>
        )}
      </div>

      <div className="min-w-0">
        <p className="truncate text-base font-bold text-navy">{person.name}</p>
        <p
          className={`mt-0.5 text-sm leading-snug ${
            accentRole ? "font-medium text-teal-dark" : "text-slate-600"
          }`}
        >
          {person.role}
        </p>
      </div>
    </div>
  );
}
