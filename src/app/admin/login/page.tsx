import { login } from "./actions";

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center px-6 py-16">
      <h1 className="text-3xl font-bold text-brand-dark">Admin Login</h1>
      <p className="mt-2 text-lg">Enter the admin password to manage the horse listings.</p>
      <form action={login} className="mt-6 space-y-4">
        <div>
          <label htmlFor="password">Password</label>
          <input id="password" name="password" type="password" required autoFocus />
        </div>
        {error && (
          <p className="font-semibold text-accent">That password isn&apos;t correct. Please try again.</p>
        )}
        <button type="submit" className="btn btn-primary w-full text-lg">
          Log In
        </button>
      </form>
    </div>
  );
}
