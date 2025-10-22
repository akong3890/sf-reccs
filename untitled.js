const useProxy = true;
const proxy = "https://cors-anywhere.herokuapp.com";

function getLocation() {
  const cache = JSON.parse(localStorage.getItem('cachedLocation') || '{}');
  const now = Date.now();

  if (cache.timestamp && now - cache.timestamp < 10 * 60 * 1000) {
  useLocation(cache.lat, cache.lng);
}

else {
  navigator.geolocation.getCurrentPosition(pos => {
  const lat = pos.coords.latitude;
  const lng = pos.coords.longitude;

  localStorage.setItem('cachedLocation', JSON.stringify({ lat, lng, timestamp: now }));
  useLocation(lat, lng);
}, () => alert("Location access denied or unavailable."));
}}

async function useLocation(lat, lng) {
  	const endpoint = `https://maps.googleapis.com/maps/api/place/nearbysearch/json?location=${lat},${lng}&radius=1500&type=cafe&key=${apiKey}`;
  	const url = useProxy ? proxy + endpoint: endpoint;
  	try {
  		const response = await fetch(url);
  		const data = await response.json();

  		if (data.results) {
  			displayCards(data.results);
  		} else {
  			alert("No available reccomendations.");
  		}
  	} catch (e) {
  		console.error("Error fetching Places API: ", e);
  		alert("Error fetching recommendations.")
}
  }

  

 function displayCards(establishments) {
 	const container = document.querySelector('.cards');
 	container.innerHTML= '';

 	establishments.forEach((establishment, i) => {
 		const wrapper = document.createElement('div');
 		wrapper.clasname = 'swiper-wrapper';
 		wrapper.style.zIndex = 200 - i

 		var newCards = document.querySelectorAll('.location-card:not(.removed)');
 		var allCards = document.querySelectorAll('.location-card');

 		const card = document.createElement("div");
 		card.className = "location-card";

 		const imgUrl = establishment.photos?.[0]>.photo_reference
 		? `https://maps.googleapis.com/maps/api/place/photo?maxwidth=400&photoreference=${establishment.photos[0].photo_reference}&key=${apiKey}`
  : "https://via.placeholder.com/250x150?text=No+Image";

  		const establishmentData = {
  			name: establishment.name,
  			place_id: establishment.place_id,
  			photo: imgUrl,
  			rating: establishment.rating || 'N/A'
  		};

  		card.innerHTML = '
  		<img src ="${imgUrl}" alt="${establishment.name}" />
  		<h3>${establishment.name}</h3>
  		<p>🎉 Rating: ${establishment.rating || 'N/A'}</p>
  		<p><small>Swipe right to save ✅</small></p>
  		';

  		wrapper.appendChild(card);
  		container.appendChild(wrapper);

  		const hammerH = new Hammer(wrapper);
  		hammerH.on('swipeleft', () => {
  			wrapper.style.transform = 'translateX(-150%) rotate(-15deg)';
  			wrapper.style.opacity = 0;
  			setTimeout(() => wrapper.remove(), 100);
  		});

  		hammerH.on('swiperight', () => {
  			saveEstablishment(JSON.stringify(establishmentData));
  			wrapper.style.transform = 'translateX(150%) rotate(15deg)';
  			wrapper.style.opacity - 0;
  			setTimeout(() => wrapper.remove(), 100)
  		});
 	});

 	}

 function saveEstablishment(establishmentJSON) {
 	const establishment = JSON.parse(establishmentJSON);
 	let saved = JSON.parse(localStorage.getItem("savedPlaces") || "[]");

 	if (!saved.find(p => p.place_id === establishment.place_id)) {
 		saved.push(establishment);
 		localStorage.setItem("savedPlaces", JSON.stringify(saved));
 		alert('${establishment.name} saved~');
 	} else {
 		alert('${establishment.name} already saved.');
 	}
 }

 function showSaved() {

	 const container = document.querySelector('.cards');
	 container.innerHTML = '';
	 const saved = JSON.parse(localStorage.getItem('savedCafes') || "[]");
	 if (saved.length === 0) {
	 	container.innerHTML - '<p> No places saved yet 🗿</p>';
	 	return;
	 }

	 saved.forEach(establishment) => {
	 	const card = document.createElement('div');
	 	card.className = 'location-card';
	 	card.innerHTML = '
	 	<img src = "${establishment.photo}" alt="${establishment.name}" />
	 	<h3>${establishment.name}</h3>
  		<p>🎉 Rating: ${establishment.rating}</p>
	 	';
	 	container.appendChild(card);
	 }

 }


