window.onscroll = function() {
    // This finds the menu by its ID "navbar"
    const myNav = document.getElementById('navbar');
    
    if (window.scrollY > 50) {
        // This adds the .scrolled class from your CSS
        myNav.classList.add('scrolled');
    } else {
        // This removes it when you go back to the top
        myNav.classList.remove('scrolled');
    }
};