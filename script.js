document.getElementById("mediaForm").addEventListener("submit", function (e) {
    e.preventDefault(); // Evita que a página recarregue
  
    // Pegar os valores das notas
    const nota1 = parseFloat(document.getElementById("nota1").value);
    const nota2 = parseFloat(document.getElementById("nota2").value);
    const nota3 = parseFloat(document.getElementById("nota3").value);
  
    // Verifica se os valores são válidos
    if (isNaN(nota1) || isNaN(nota2) || isNaN(nota3)) {
      document.getElementById("resultado").innerText = "Por favor, insira todas as notas corretamente.";
      return;
    }
  
    // Calcular a média
    const media = (nota1 + nota2 + nota3) / 3;
  
    // Mostrar o resultado
    document.getElementById("resultado").innerText = `A média é: ${media.toFixed(2)}`;
  });