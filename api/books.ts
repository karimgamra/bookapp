import axios from "axios";


const api = axios.create({
    baseURL : "https://openlibrary.org"
})
//https://openlibrary.org/search.json?q=harry+potter&page=2&limit=50
export type Book = {
  key: string;
  title: string;
  author_name?: string[];
  cover_i?: number;
};


export async function searchBook(q: string) {
  if (!q) return [];

  const res = await api.get("/search.json", {
    params: { q, limit: 20 },  
  });

  // res.data contains the parsed JSON
  const docs = res.data.docs ?? [];

  return docs.map((d: any) => ({
    key: d.key,
    title: d.title,
    author_name: d.author_name,
    cover_i: d.cover_i,
  })) as Book[];
}

export function coverUrl(cover_i?: number, size: "S"|"M"|"L"="M") {
  return cover_i
    ? `https://covers.openlibrary.org/b/id/${cover_i}-${size}.jpg`
    : undefined;
}


export async function getBookByWorkId(workId: string) {
  if (!workId) return null;
  const res = await api.get(`/works/${workId}.json`);
  return res.data;
}
