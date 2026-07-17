const progressBar = document.getElementById("progress-bar");
const postsContainer = document.getElementById("posts-container");

// Scroll Indicator
window.addEventListener("scroll", () => {

    const scrollTop = document.documentElement.scrollTop;

    const scrollHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const percentage = (scrollTop / scrollHeight) * 100;

    progressBar.style.width = percentage + "%";
});

// Fetch Posts
async function getPosts() {

    try {

        const response = await fetch("https://dummyjson.com/posts");

        const data = await response.json();

        displayPosts(data.posts);

    } catch (error) {

        console.log(error);

    }

}

getPosts();

function displayPosts(posts) {

    postsContainer.innerHTML = "";

    posts.forEach(post => {

        const card = document.createElement("div");

        card.classList.add("card");

        card.innerHTML = `
            <h2>${post.title}</h2>

            <p>${post.body}</p>

            <strong>Tags:</strong> ${post.tags.join(", ")}
        `;

        postsContainer.appendChild(card);

    });

}