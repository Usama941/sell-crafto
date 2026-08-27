"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import StatForm from "@/components/admin/StatForm";
import type { Stat } from "@/lib/types";
import { deleteStat } from "@/app/admin/results/actions";

type StatsManagerProps = {
  stats: Stat[];
};

function preview(stat: Stat) {
  const num = Number(stat.value).toFixed(stat.decimals ?? 0);
  return `${stat.prefix ?? ""}${num}${stat.magnitude ?? ""}${stat.unit ?? ""}`;
}

export default function StatsManager({ stats }: StatsManagerProps) {
  const router = useRouter();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const editing = stats.find((s) => s.id === editingId);

  const refresh = () => router.refresh();

  const onDelete = async (id: string) => {
    if (!window.confirm("Delete this stat?")) return;
    setError(null);
    const formData = new FormData();
    formData.set("id", id);
    const result = await deleteStat(formData);
    if (result.error) {
      setError(result.error);
      return;
    }
    if (editingId === id) setEditingId(null);
    refresh();
  };

  return (
    <div className="mt-10 grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
      <div>
        <h2 className="font-display text-xl tracking-display text-foreground">
          Stats
        </h2>
        {error ? (
          <p className="mt-3 text-sm text-orange" role="alert">
            {error}
          </p>
        ) : null}
        <div className="mt-4 overflow-x-auto rounded-xl border border-edge">
          <table className="w-full min-w-[32rem] text-left text-sm">
            <thead className="border-b border-edge text-xs uppercase tracking-[0.14em] text-muted">
              <tr>
                <th className="px-4 py-3 font-medium">Value</th>
                <th className="px-4 py-3 font-medium">Label</th>
                <th className="px-4 py-3 font-medium">Order</th>
                <th className="px-4 py-3 font-medium"> </th>
              </tr>
            </thead>
            <tbody>
              {stats.length === 0 ? (
                <tr>
                  <td
                    colSpan={4}
                    className="px-4 py-8 text-center text-muted"
                  >
                    No stats yet.
                  </td>
                </tr>
              ) : (
                stats.map((stat) => (
                  <tr
                    key={stat.id}
                    className="border-b border-edge last:border-0"
                  >
                    <td className="px-4 py-3 font-display text-foreground">
                      {preview(stat)}
                    </td>
                    <td className="px-4 py-3 text-muted">{stat.label}</td>
                    <td className="px-4 py-3 text-muted">{stat.sort_order}</td>
                    <td className="px-4 py-3 text-right">
                      <button
                        type="button"
                        onClick={() => setEditingId(stat.id)}
                        className="mr-3 text-sm text-muted transition-colors hover:text-foreground"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => onDelete(stat.id)}
                        className="text-sm text-muted transition-colors hover:text-orange"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="rounded-xl border border-edge bg-surface p-6 md:p-8">
        <h2 className="font-display text-xl tracking-display text-foreground">
          {editing ? "Edit stat" : "Add stat"}
        </h2>
        {editing ? (
          <button
            type="button"
            onClick={() => setEditingId(null)}
            className="mt-2 text-sm text-muted transition-colors hover:text-foreground"
          >
            ← New stat
          </button>
        ) : null}
        <div className="mt-6">
          <StatForm
            key={editing?.id ?? "new"}
            stat={editing}
            onDone={refresh}
          />
        </div>
      </div>
    </div>
  );
}
