import { fetchContractDetails, fetchContractHistory } from '@/lib/api';
import ContractDetailsClient from './ContractDetailsClient';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export default async function ContractPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const cookieStore = await cookies();
  const token = cookieStore.get('token')?.value;

  if (!token) {
    redirect('/auth/login');
  }

  let contract = null;
  let history = null;
  let error = null;

  try {
    contract = await fetchContractDetails(resolvedParams.id, token);
    history = await fetchContractHistory(resolvedParams.id, token);
  } catch (e: any) {
    error = e.message;
  }

  return (
    <main className="min-h-screen bg-neutral-950 text-white p-8 font-sans selection:bg-indigo-500/30">
      <div className="max-w-4xl mx-auto">
        <ContractDetailsClient contract={contract} history={history} error={error} />
      </div>
    </main>
  );
}
