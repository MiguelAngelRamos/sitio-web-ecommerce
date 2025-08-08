import { apiPost } from '../api/client.js';

export function isLogged(){
  return !!localStorage.getItem('token');
}

export function getUser(){
  const u = localStorage.getItem('user');
  return u ? JSON.parse(u) : null;
}

export function requireAuth(){
  if(!isLogged()){
    location.href = 'login.html?next=' + encodeURIComponent(location.pathname);
  }
}

export async function login(username, password){
  const data = await apiPost('/auth/login', { username, password });
  localStorage.setItem('token', data.token);
  localStorage.setItem('user', JSON.stringify(data));
  return data;
}

export function logout(){
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  location.href = 'index.html';
}
