const navLinks = document.querySelectorAll('.nav__links');
const app = document.getElementById('app');
navLinks.forEach(link => {
    link.addEventListener('click', ()=> {
        const section = link.dataset.section;
        loadSecton(section)
    })
})

async function loadSecton(section) {
    const path = `/assets/pages/${section}.html`;

        try {
            const response = await fetch(path);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const html = await response.text();
            app.innerHTML = html
            console.log(response.url);
        } catch (err){
            app.innerHTML = `<p>Error loading content</p>`
            console.error(err);
        }
}
window.addEventListener('DOMContentLoaded', ()=> {
        loadSecton('who-i-am');
});
