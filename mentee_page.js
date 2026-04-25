function loadPage(pageName) {
    // Update the sidebar active class
    let sidebarItems = document.querySelectorAll('.sidebar-item');
    sidebarItems.forEach(item => item.classList.remove('active'));
    
    // Highlight the clicked item
    let activeItem = document.querySelector(`.sidebar-item[onclick="loadPage('${pageName}')"]`);
    activeItem.classList.add('active');
    
    // Fetch the content from the corresponding HTML file
    fetch(`${pageName}.html`)
        .then(response => response.text())
        .then(data => {
            // Inject the fetched content into the content area
            const content = document.getElementById("content");
            content.innerHTML = data;
        })
        .catch(error => {
            console.error('Error loading the page:', error);
            const content = document.getElementById("content");
            content.innerHTML = `<p>Sorry, there was an error loading the ${pageName} page.</p>`;
        });
}

// Load default content when the page is first opened
window.onload = function() {
    loadPage('home');
};
