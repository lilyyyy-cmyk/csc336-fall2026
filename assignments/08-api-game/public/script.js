let gemForm = document.querySelector("#gemForm");
gemForm.addEventListener("submit", async (event) => {
    let dataToSendToServer = {
        gemText: document.querySelector("#gemTextInput").value
    }
    await fetch("/gems", {
        method: "POST",
        header: { "Content-Type": "application/json" },
        body: JSON.stringify(dataToSendToServer)
    })
});