function showScreen(screenId) {

    // Find every screen
    const screens =
        document.querySelectorAll(".screen");

    // Hide all screens
    screens.forEach(function(screen) {

        screen.classList.remove("active");

    });

    // Show requested screen
    const selectedScreen =
        document.getElementById(screenId);

    if (selectedScreen) {

        selectedScreen.classList.add("active");

        // Move page back to top
        window.scrollTo(0, 0);
    }
}