// FORM SUBMIT
document.getElementById("supportForm").addEventListener("submit", function(e) {
    e.preventDefault();
    document.getElementById("successMsg").innerText = "✅ Request submitted successfully!";
});

// CHATBOT
function chat() {
    let input = document.getElementById("userInput").value;
    let chatBox = document.getElementById("chatBox");

    if (input === "") return;

    chatBox.innerHTML += `<p class="user">You: ${input}</p>`;

    let reply = "";

    let text = input.toLowerCase();

    if (text.includes("help")) {
        reply = "Fill the form above for support.";
    } else if (text.includes("emergency")) {
        reply = "Call 108 immediately 🚑";
    } else if (text.includes("services")) {
        reply = "We provide medical and volunteer support.";
    } else {
        reply = "Sorry, I didn't understand.";
    }

    chatBox.innerHTML += `<p class="bot">Bot: ${reply}</p>`;

    document.getElementById("userInput").value = "";
}