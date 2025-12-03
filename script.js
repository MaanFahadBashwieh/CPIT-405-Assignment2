const apodTitle = document.getElementById('apod-title');
const apodImg = document.getElementById('apod-img');
const apodDesc = document.getElementById('apod-desc');
const dateInput = document.getElementById('date-input');
const fetchBtn = document.getElementById('fetch-btn');
const randomBtn = document.getElementById('random-btn');


const API_KEY = 'DEMO_KEY'; 

async function fetchAPOD(date = null) {
    let url = `https://api.nasa.gov/planetary/apod?api_key=${API_KEY}`;
    if (date) url += `&date=${date}`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        apodTitle.textContent = data.title;
        apodImg.src = data.url;
        apodDesc.textContent = data.explanation;
    } catch (error) {
        apodTitle.textContent = "Error fetching APOD";
        apodImg.src = "";
        apodDesc.textContent = "";
        console.error(error);
    }
}


fetchAPOD();


fetchBtn.addEventListener('click', () => {
    const date = dateInput.value;
    if (!date) {
        alert('Please select a date.');
        return;
    }
    fetchAPOD(date);
});


randomBtn.addEventListener('click', async () => {
    const start = new Date(1995, 5, 16).getTime(); 
    const end = new Date().getTime();
    const randomDate = new Date(start + Math.random() * (end - start));
    const formattedDate = randomDate.toISOString().split('T')[0];
    dateInput.value = formattedDate;
    fetchAPOD(formattedDate);
});
