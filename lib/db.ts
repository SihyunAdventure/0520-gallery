import { sql } from "@vercel/postgres";

export type Submission = {
  id: string;
  name: string;
  title: string;
  url: string;
  description: string | null;
  created_at: string;
};

export async function listSubmissions(): Promise<Submission[]> {
  const { rows } = await sql<Submission>`
    select id, name, title, url, description, created_at
    from submissions
    order by created_at desc
    limit 200
  `;
  return rows;
}

export async function insertSubmission(input: {
  name: string;
  title: string;
  url: string;
  description: string | null;
}): Promise<void> {
  await sql`
    insert into submissions (name, title, url, description)
    values (${input.name}, ${input.title}, ${input.url}, ${input.description})
  `;
}
