const form = document.querySelector("#ownerAccessForm");
const errorEl = document.querySelector("#ownerAuthError");
const submit = document.querySelector("#ownerSubmit");
form.addEventListener("submit", async event => {
  event.preventDefault();
  errorEl.hidden = true;
  submit.disabled = true;
  try {
    const {data,error} = await window.pontilhaoClient.auth.signInWithPassword({email:document.querySelector("#ownerEmail").value.trim(),password:document.querySelector("#ownerPassword").value});
    if(error || !data?.session) throw new Error(error?.message || "Não foi possível entrar.");
    location.replace("/admin");
  } catch(error) {
    errorEl.textContent = error.message === "Invalid login credentials" ? "E-mail ou senha incorretos." : error.message || "Não foi possível entrar. Tente novamente.";
    errorEl.hidden = false;
  } finally { submit.disabled = false; }
});
