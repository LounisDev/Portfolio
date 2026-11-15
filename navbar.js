fetch("navbar.html")
  .then(response => {
    if (!response.ok) throw new Error(`Could not load navbar: ${response.status}`);
    return response.text();
  })
  .then(html => {
    document.getElementById("navbar-placeholder").innerHTML = html;
  })
  .catch(error => console.error(error));