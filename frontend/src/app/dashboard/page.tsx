import { fetchContracts } from '@/lib/api';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import DashboardClient from './DashboardClient';

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const resolvedSearchParams = await searchParams;
  const page = typeof resolvedSearchParams.page === 'string' ? parseInt(resolvedSearchParams.page) : 0;
  const size = typeof resolvedSearchParams.size === 'string' ? parseInt(resolvedSearchParams.size) : 10;
  const search = typeof resolvedSearchParams.search === 'string' ? resolvedSearchParams.search : undefined;
  const status = typeof resolvedSearchParams.status === 'string' ? resolvedSearchParams.status : undefined;

  const cookieStore = await cookies();
  const token = cookieStore.get('token')?.value;

  if (!token) {
    redirect('/auth/login');
  }

  let initialData = null;
  let error = null;

  try {
    initialData = await fetchContracts(page, size, search, status, token);
  } catch (e: any) {
    error = e.message;
  }

  return (
    <main className="min-h-screen bg-neutral-950 text-white p-8 font-sans selection:bg-indigo-500/30">
      <div className="max-w-6xl mx-auto space-y-8">
        <header className="flex flex-col gap-2">
          <h1 className="text-4xl font-bold tracking-tight bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent">
            Contracts Dashboard
          </h1>
          <p className="text-neutral-400">Manage and track your contracts in real-time.</p>
        </header>

        <DashboardClient 
          initialData={initialData} 
          error={error} 
          currentPage={page} 
          currentSize={size} 
          currentSearch={search}
          currentStatus={status}
        />
      </div>
    </main>
  );
}
