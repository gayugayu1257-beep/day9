const textInput = document.getElementById("textInput");
const wordcount = document.getElementById("wordcount");

textInput.addEventListener("input", () => {
    let text = textInput.value.trim();
    let words = text.split(/\s+/).filter(word => word.length > 0);
    
    wordcount.textContent = text.length === 0 ? 0 : words.length;

});