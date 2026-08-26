"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import ClientForm from "@/components/admin/ClientForm";
import type { Client } from "@/lib/types";
import { deleteClient } from "@/app/admin/clients/actions";

type ClientsManagerProps = {
  clients: Client[];
};

export default function ClientsManager({ clients }: ClientsManagerProps) {
  const router = useRouter();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const editing = clients.find((c) => c.id === editingId);

  const refresh = () => router.refresh();

  const onDelete = async (id: string) => {
    if (!window.confirm("Delete this client?")) return;
    setError(null);
    const formData = new FormData();
    formData.set("id", id);
    const result = await deleteClient(formData);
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
          All clients
        </h2>
        {error ? (
          <p className="mt-3 text-sm text-orange" role="alert">
            {error}
          </p>
        ) : null}
        <div className="mt-4 overflow-x-auto rounded-xl border border-edge">
          <table className="w-full min-w-[36rem] text-left text-sm">
            <thead className="border-b border-edge text-xs uppercase tracking-[0.14em] text-muted">
              <tr>
                <th className="px-4 py-3 font-medium">Logo</th>
                <th className="px-4 py-3 font-medium">Name</th>
                <th className="px-4 py-3 font-medium">Order</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium"> </th>
              </tr>
            </thead>
            <tbody>
              {clients.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    className="px-4 py-8 text-center text-muted"
                  >
                    No clients yet.
                  </td>
                </tr>
              ) : (
                clients.map((client) => (
                  <tr key={client.id} className="border-b border-edge last:border-0">
                    <td className="px-4 py-3">
                      {client.logo_url ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={client.logo_url}
                          alt=""
                          className="h-8 w-auto max-w-[5rem] object-contain"
                        />
                      ) : (
                        <span className="text-muted">—</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-foreground">{client.name}</td>
                    <td className="px-4 py-3 text-muted">{client.sort_order}</td>
                    <td className="px-4 py-3 text-muted">
                      {client.is_active ? "Active" : "Inactive"}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        type="button"
                        onClick={() => setEditingId(client.id)}
                        className="mr-3 text-sm text-muted transition-colors hover:text-foreground"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => onDelete(client.id)}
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
          {editing ? "Edit client" : "Add client"}
        </h2>
        {editing ? (
          <button
            type="button"
            onClick={() => setEditingId(null)}
            className="mt-2 text-sm text-muted transition-colors hover:text-foreground"
          >
            ← New client
          </button>
        ) : null}
        <div className="mt-6">
          <ClientForm
            key={editing?.id ?? "new"}
            client={editing}
            onDone={refresh}
          />
        </div>
      </div>
    </div>
  );
}
