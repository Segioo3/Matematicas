if (sessionStorage.getItem("cookies") === "aceptadas" ||
    sessionStorage.getItem("cookies") === "rechazadas") {
    document.getElementById("cookie-overlay").classList.add("oculto");
} else {
    document.body.classList.add("scroll-bloqueado");
}

function aceptarCookies() {
    sessionStorage.setItem("cookies", "aceptadas");
    document.getElementById("cookie-overlay").classList.add("oculto");
    document.body.classList.remove("scroll-bloqueado");
}

function rechazarCookies() {
    sessionStorage.setItem("cookies", "rechazadas");
    document.getElementById("cookie-overlay").classList.add("oculto");
    document.body.classList.remove("scroll-bloqueado");
    window.location.href = 'https://www.google.com/search?q=google&rlz=1C1GCEU_esES1232ES1232&oq=google&gs_lcrp=EgZjaHJvbWUyBggAEEUYOTIYCAEQLhhDGIMBGMcBGLEDGNEDGIAEGIoFMggIAhBFGCcYOzIGCAMQIxgnMgYIBBBFGDsyEggFEAAYQxiDARixAxiABBiKBTIGCAYQRRg8MgYIBxAFGEDSAQgxNTI2ajBqN6gCCLACAfEFj39pTI38LUjxBY9_aUyN_C1I&sourceid=chrome&source=chrome.ob&ie=UTF-8';
} 

function ocultarOverlay() {
    document.getElementById("cookie-overlay").classList.add("oculto");
    document.body.classList.remove("scroll-bloqueado");
}