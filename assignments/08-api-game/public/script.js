let gemForm = document.querySelector("#gemForm");

let getGemInfo = async () => {
    let response = fetch("https://gemfyi.com/api/v1/gems/");
    let json = await response.json();
    return json;
}

gemForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    let dataToSendToServer = {
        gemText: document.querySelector("#gemTextInput").value
    }
    await fetch("/gems", {
        method: "POST",
        header: { "Content-Type": "application/json" },
        body: JSON.stringify(dataToSendToServer)
    })
});