const API_KEY = "AIzaSyAvJtlp8T38OpHIKFezQuxCZp-fWIff0aI";
const CHANNEL_ID = "UCTNV4o1EeJDqzGHxCr9cymw";

async function carregarVideos() {
    const videosContainer = document.getElementById("videos");

    videosContainer.innerHTML = "<p>Carregando vídeos...</p>";

    try {

        const resposta = await fetch(
            `https://www.googleapis.com/youtube/v3/search?part=snippet&channelId=${CHANNEL_ID}&maxResults=50&order=date&type=video&key=${API_KEY}`
        );

        const dados = await resposta.json();

        videosContainer.innerHTML = "";

        dados.items.forEach(video => {

            const videoId = video.id.videoId;
            const titulo = video.snippet.title;
            const thumb = video.snippet.thumbnails.high.url;

            videosContainer.innerHTML += `
                <a class="video-card"
                   href="https://www.youtube.com/watch?v=${videoId}"
                   target="_blank">

                    <img src="${thumb}" alt="${titulo}">

                    <h3>${titulo}</h3>

                </a>
            `;
        });

    } catch (erro) {

        videosContainer.innerHTML = `
            <p>
                Não foi possível carregar os vídeos.
            </p>
        `;

        console.error(erro);
    }
}

carregarVideos();