let textArea = document.getElementById("textBox");
let wordCounter = document.getElementById("wordCount");

textArea.addEventListener("input", function () {
  let text = textArea.value.trim();

  // Text ko split krna, multiple spaces bhi ignore honge
  let words = text.split(/\s+/);

  // Agar text empty ho to zero show karo
  if (text === "") {
    wordCounter.textContent = 0;
  } else {
    wordCounter.textContent = words.length;
  }
});