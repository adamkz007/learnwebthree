import { getCollection } from 'astro:content';

export async function GET() {
  const notes = await getCollection('notes');
  const index = Object.fromEntries(
    notes.map((n) => [
      n.id,
      {
        slug: n.id,
        title: n.data.title,
        summary: n.data.summary,
        cluster: n.data.cluster,
        status: n.data.status,
      },
    ]),
  );
  return new Response(JSON.stringify(index), {
    headers: { 'Content-Type': 'application/json' },
  });
}
