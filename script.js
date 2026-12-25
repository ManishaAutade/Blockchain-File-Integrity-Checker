let currentHash = "";

async function generateHash() {

    const file = document.getElementById("fileInput").files[0];

    if (!file) {
        alert("Please select a file!");
        return;
    }

    const buffer = await file.arrayBuffer();

    const hashBuffer = await crypto.subtle.digest(
        "SHA-256",
        buffer
    );

    const hashArray = Array.from(new Uint8Array(hashBuffer));

    currentHash = hashArray
        .map(b => b.toString(16).padStart(2, "0"))
        .join("");

    document.getElementById("hash").innerText = currentHash;

    document.getElementById("result").innerText =
        "Hash generated successfully!";
}

function registerFile() {

    if (!currentHash) {
        alert("Generate hash first!");
        return;
    }

    localStorage.setItem("originalHash", currentHash);

    document.getElementById("result").innerText =
        "Original file registered!";
}

function verifyFile() {

    if (!currentHash) {
        alert("Generate hash first!");
        return;
    }

    const originalHash = localStorage.getItem("originalHash");

    if (!originalHash) {
        alert("Register original file first!");
        return;
    }

    if (currentHash === originalHash) {

        document.getElementById("result").innerText =
            "File is unchanged!";

    } else {

        document.getElementById("result").innerText =
            "Warning! File has been modified!";

    }
}