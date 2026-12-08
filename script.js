function viewProfile(index) {

    const messages = [
        "Hello! I am Maheswari. I am interested in AI and learning new technologies.",
        "Hello! I am Ayesha. I enjoy web designing and creative projects.",
        "Hello! I am Prasanna. I enjoy programming and problem solving."
    ];

    const info = document.getElementById("info" + index);

    if (info.innerText === "") {
        info.innerText = messages[index];
    } else {
        info.innerText = "";
    }
}