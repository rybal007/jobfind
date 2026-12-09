export const instant = false;

export default async function JobDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-10">
      <h1 className="text-3xl font-bold">Job details</h1>
      <p className="mt-4 text-zinc-600">Viewing job: {id}</p>
    </main>
  );
}
