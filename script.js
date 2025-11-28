document.addEventListener("DOMContentLoaded", () => {


  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("show");
    });
  }


  const form = document.getElementById("form-comentario");
  const lista = document.getElementById("lista-comentarios");
  const contador = document.getElementById("contador-comentarios");
  const mensagemInput = document.getElementById("mensagem");
  const charCounter = document.getElementById("char-counter");
  const maxChars = 180;

  if (!form || !lista) return;

  let comentarios = JSON.parse(localStorage.getItem("comentarios")) || [];

  const salvarLocal = () => {
    localStorage.setItem("comentarios", JSON.stringify(comentarios));
  };

  const renderComentarios = () => {
    lista.innerHTML = "";
    
    if (comentarios.length === 0) {
      lista.innerHTML = "<p>Seja o primeiro a comentar!</p>";
      if (contador) contador.textContent = "0";
      return;
    }

    comentarios.forEach((c, index) => {
      const div = document.createElement("div");
      div.classList.add("comentario", "fade-in");

      const nomeEl = document.createElement("h4");
      nomeEl.textContent = c.nome;

      const msgEl = document.createElement("p");
      msgEl.textContent = c.mensagem;

      const dataEl = document.createElement("small");
      dataEl.textContent = c.data;

      const btnExcluir = document.createElement("button");
      btnExcluir.textContent = "Excluir";
      btnExcluir.classList.add("btn-excluir");

      btnExcluir.addEventListener("click", () => {
        if (confirm("Deseja realmente excluir este comentário?")) {
          comentarios.splice(index, 1);
          salvarLocal();
          renderComentarios();
        }
      });

      div.appendChild(nomeEl);
      div.appendChild(msgEl);
      div.appendChild(dataEl);
      div.appendChild(btnExcluir);

      lista.appendChild(div);
    });

    if (contador) contador.textContent = comentarios.length;
  };

  renderComentarios();


  mensagemInput.addEventListener("input", () => {
    let chars = mensagemInput.value.length;
    charCounter.textContent = `${chars}/${maxChars}`;

    if (chars > maxChars) {
      mensagemInput.value = mensagemInput.value.substring(0, maxChars);
      charCounter.textContent = `${maxChars}/${maxChars}`;
    }
  });

  
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const mensagem = mensagemInput.value.trim();
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!nome || !email || !mensagem)
      return showFeedback("Preencha todos os campos!", "erro");

    if (!emailRegex.test(email))
      return showFeedback("Digite um e-mail válido!", "erro");

    const novoComentario = {
      nome,
      mensagem,
      data: new Date().toLocaleString()
    };

    comentarios.unshift(novoComentario);
    salvarLocal();
    renderComentarios();
    form.reset();
    charCounter.textContent = `0/${maxChars}`;

    showFeedback("Comentário publicado!", "sucesso");
  });

 
  function showFeedback(texto, tipo) {
    const box = document.createElement("div");
    box.className = tipo === "sucesso" ? "feedback sucesso" : "feedback erro";
    box.textContent = texto;
    document.body.appendChild(box);

    setTimeout(() => {
      box.classList.add("show");
    }, 50);

    setTimeout(() => {
      box.classList.remove("show");
      setTimeout(() => box.remove(), 300);
    }, 2500);
  }
});
