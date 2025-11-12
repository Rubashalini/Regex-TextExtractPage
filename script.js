function extractData() {
    
    let text = document.getElementById("text").value;

    // Output elements
    let emailBox = document.getElementById("emails");
    let dateBox = document.getElementById("dates");
    let urlBox = document.getElementById("url");

    // If empty
    if (text.trim() === "") {
        emailBox.textContent = "None found.";
        dateBox.textContent = "None found.";
        urlBox.textContent = "None found.";
        return;
    }

    // Regex patterns
    let emailPattern = /[a-zA-Z0-9._-]+@[a-zA-Z0-9._-]+\.[a-zA-Z]+/g;
    let datePattern = /\b\d{1,2}[\/.-]\d{1,2}[\/.-]\d{2,4}\b/g;
    let urlPattern = /https:\/\/www\.digitalgrowthhub\.com\/events/g;


    // Extract matches
    let emails = text.match(emailPattern);
    let dates = text.match(datePattern);
    let url = text.match(urlPattern);

    // result
    emailBox.innerHTML = emails ? emails.join("<br>") : "None found.";
    dateBox.innerHTML = dates ? dates.join("<br>") : "None found.";
    urlBox.innerHTML = times ? url.join("<br>") : "None found.";
}
