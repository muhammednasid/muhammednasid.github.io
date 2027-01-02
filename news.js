
const newsItems = [
    {
    date: "January 2027",
    title: "New Research Achievement",
    text: "Write your news update here.Successfully completed my M.Sc. in Applied Mathematics at the Central University of Tamil Nadu,Successfully completed my M.Sc. in Applied Mathematics at the Central University of Tamil Nadu"
    },
    {
        date: "December 2026",
        title: "Completed M.Sc. Applied Mathematics",
        text: "Successfully completed my M.Sc. in Applied Mathematics at the Central University of Tamil Nadu."
    },
    {
        date: "December 2026",
        title: "Launched Academic Portfolio Website",
        text: "Launched my personal academic website to share my education, research interests, projects, and updates."
    },
    {
        date: "2026",
        title: "Completed Master's Dissertation",
        text: "Completed my dissertation on numerical methods for tempered fractional partial differential equations using finite difference methods."
    }
];


function displayNews(containerId, limit) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const isHomePage = typeof limit === "number";
    const items = isHomePage ? newsItems.slice(0, limit) : newsItems;

    container.innerHTML = items.map((item, index) => `
        <div class="news-item">
            <span class="news-date">${item.date}</span>
            <h3>${item.title}</h3>

            ${isHomePage ? `
                <p class="news-preview">${item.text}</p>
                <details class="news-read-more">
                    <summary>Read more</summary>
                    <p>${item.text}</p>
                </details>
            ` : `
                <p>${item.text}</p>
            `}
        </div>
    `).join("");
}

displayNews("latest-news-list", 3);
displayNews("all-news-list");

