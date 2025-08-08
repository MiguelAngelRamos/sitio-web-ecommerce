import { login } from '../services/auth.js';

const form = document.getElementById('login-form');

form.addEventListener('submit', async (e)=>{
  e.preventDefault();
  if(!form.checkValidity()){
    form.classList.add('was-validated');
    return;
  }
  const username = document.getElementById('username').value.trim();
  const password = document.getElementById('password').value.trim();
  try{
    await login(username, password);
    const params = new URLSearchParams(location.search);
    const next = params.get('next') || 'index.html';
    location.href = next;
  }catch(err){
    alert('Credenciales inválidas.');
  }
});
