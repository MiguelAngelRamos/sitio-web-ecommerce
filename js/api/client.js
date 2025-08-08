export const API_BASE = 'https://dummyjson.com';

function authHeader(){
  const token = localStorage.getItem('token');
  return token ? { 'Authorization': `Bearer ${token}` } : {};
}

export async function apiGet(path, params={}){
  const url = new URL(API_BASE + path);
  Object.entries(params).forEach(([k,v]) => (v!==undefined && v!=='') && url.searchParams.set(k, v));
  const res = await fetch(url, { headers: { ...authHeader() } });
  if(!res.ok) throw new Error(`GET ${url} -> ${res.status}`);
  return res.json();
}

export async function apiPost(path, body){
  const res = await fetch(API_BASE + path, {
    method: 'POST',
    headers: { 'Content-Type':'application/json', ...authHeader() },
    body: JSON.stringify(body)
  });
  if(!res.ok) throw new Error(`POST ${path} -> ${res.status}`);
  return res.json();
}
