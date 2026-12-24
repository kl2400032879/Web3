
async function generateHash() {

    const text = document.getElementById("inputText").value;

    if (text.trim() === "") {
        alert("Please enter some text!");
        return;
    }

    const encoder = new TextEncoder();
    const data = encoder.encode(text);

    const hashBuffer = await crypto.subtle.digest("SHA-256", data);

    const hashArray = Array.from(new Uint8Array(hashBuffer));

    const hashHex = hashArray
        .map(byte => byte.toString(16).padStart(2, "0"))
        .join("");

    document.getElementById("hashOutput").innerText = hashHex;
}

function copyHash() {

    const hash = document.getElementById("hashOutput").innerText;

    if (hash === "Your hash will appear here...") {
        alert("Generate a hash first!");
        return;
    }

    navigator.clipboard.writeText(hash)
        .then(() => alert("Hash copied successfully!"))
        .catch(() => alert("Unable to copy hash."));
}
