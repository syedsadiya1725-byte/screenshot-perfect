
import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { supabase } from "@/integrations/supabase/client";

type Enquiry = {
  id: string;
  name: string;
  phone: string;
  service: string;
  enquiry_type: string;
  event_date: string | null;
  message: string;
  status: string;
  created_at: string;
};

export const Route = createFileRoute("/admin")({
  component: AdminPage,
});

function AdminPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [userId, setUserId] = useState<string | null>(null);
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [busyId, setBusyId] = useState<string | null>(null);

  async function loadEnquiries() {
    const { data, error } = await supabase
      .from("enquiries")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      setError(error.message);
      return;
    }

    setEnquiries(data ?? []);
  }

  useEffect(() => {
    let active = true;

    async function checkAdmin() {
      const { data: { user } } = await supabase.auth.getUser();

      if (!active) return;

      if (!user) {
        setLoading(false);
        return;
      }

      const { data, error } = await supabase
        .from("admin_users")
        .select("user_id")
        .eq("user_id", user.id)
        .maybeSingle();

      if (!active) return;

      if (error || !data) {
        await supabase.auth.signOut();
        setError("You are not authorized to access this page.");
        setLoading(false);
        return;
      }

      setUserId(user.id);
      await loadEnquiries();

      if (active) setLoading(false);
    }

    checkAdmin();

    return () => {
      active = false;
    };
  }, []);

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error || !data.user) {
      setError(error?.message ?? "Login failed.");
      setLoading(false);
      return;
    }

    const { data: admin, error: adminError } = await supabase
      .from("admin_users")
      .select("user_id")
      .eq("user_id", data.user.id)
      .maybeSingle();

    if (adminError || !admin) {
      await supabase.auth.signOut();
      setError("You are not authorized to access this page.");
      setLoading(false);
      return;
    }

    setUserId(data.user.id);
    await loadEnquiries();
    setLoading(false);
  }

  async function updateStatus(id: string, status: "confirmed" | "rejected") {
    setBusyId(id);
    setError("");

    const { error } = await supabase
      .from("enquiries")
      .update({ status })
      .eq("id", id);

    if (error) {
      setError(error.message);
    } else {
      await loadEnquiries();
    }

    setBusyId(null);
  }

  async function handleLogout() {
    await supabase.auth.signOut();
    setUserId(null);
    setEnquiries([]);
    setPassword("");
    setError("");
  }

  if (loading) {
    return <main className="min-h-screen grid place-items-center">Loading...</main>;
  }

  if (!userId) {
    return (
      <main className="min-h-screen grid place-items-center bg-background px-4">
        <form
          onSubmit={handleLogin}
          className="w-full max-w-md space-y-5 rounded-xl border bg-card p-6"
        >
          <div>
            <h1 className="text-2xl font-semibold">Admin Login</h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Sign in to manage studio enquiries.
            </p>
          </div>

          <div>
            <label htmlFor="admin-email" className="mb-2 block text-sm">
              Email
            </label>
            <input
              id="admin-email"
              type="email"
              required
              autoComplete="username"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="w-full rounded-md border bg-background px-3 py-2"
            />
          </div>

          <div>
            <label htmlFor="admin-password" className="mb-2 block text-sm">
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="w-full rounded-md border bg-background px-3 py-2"
            />
          </div>

          {error && <p role="alert" className="text-sm text-destructive">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-md bg-primary px-4 py-2 text-primary-foreground disabled:opacity-50"
          >
            Login
          </button>
        </form>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background px-4 py-8">
      <div className="mx-auto max-w-6xl">
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-semibold">Studio Dashboard</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Manage customer enquiries and booking requests.
            </p>
          </div>
          <button
            onClick={handleLogout}
            className="rounded-md border px-4 py-2"
          >
            Logout
          </button>
        </header>

        {error && <p role="alert" className="mb-4 text-sm text-destructive">{error}</p>}

        <p className="mb-4 text-sm text-muted-foreground">
          Total enquiries: {enquiries.length}
        </p>

        {enquiries.length === 0 ? (
          <p className="rounded-lg border p-6">No enquiries found.</p>
        ) : (
          <div className="grid gap-4">
            {enquiries.map((item) => (
              <article key={item.id} className="space-y-3 rounded-xl border bg-card p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h2 className="text-lg font-semibold">{item.name}</h2>
                    <p className="text-sm text-muted-foreground">{item.phone}</p>
                  </div>
                  <span className="rounded-full border px-3 py-1 text-sm">
                    {item.status}
                  </span>
                </div>

                <p><strong>Type:</strong> {item.enquiry_type}</p>
                <p><strong>Service:</strong> {item.service}</p>
                <p><strong>Event date:</strong> {item.event_date ?? "Not provided"}</p>
                <p><strong>Message:</strong> {item.message}</p>
                <p className="text-xs text-muted-foreground">
                  Received: {new Date(item.created_at).toLocaleString()}
                </p>

                {item.status === "pending" && (
                  <div className="flex flex-wrap gap-3 pt-2">
                    <button
                      onClick={() => updateStatus(item.id, "confirmed")}
                      disabled={busyId === item.id}
                      className="rounded-md bg-primary px-4 py-2 text-primary-foreground disabled:opacity-50"
                    >
                      Confirm
                    </button>
                    <button
                      onClick={() => updateStatus(item.id, "rejected")}
                      disabled={busyId === item.id}
                      className="rounded-md border px-4 py-2 disabled:opacity-50"
                    >
                      Reject
                    </button>
                  </div>
                )}
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
