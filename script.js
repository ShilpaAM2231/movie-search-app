async function searchMovie(){

const movie = document.getElementById("movieInput").value.trim()

const result = document.getElementById("movieResult")

if(movie === ""){
result.innerHTML = "Please enter a movie name"
return
}

const apiKey = "YOUR_API_KEY"

const url = `https://www.omdbapi.com/?t=${movie}&apikey=${apiKey}`

result.innerHTML = "Loading..."

const response = await fetch(url)

const data = await response.json()

if(data.Response === "False"){
result.innerHTML = "Movie not found"
return
}

result.innerHTML = `
<h3>${data.Title}</h3>
<img src="${data.Poster}">
<p><strong>Year:</strong> ${data.Year}</p>
<p><strong>IMDB Rating:</strong> ${data.imdbRating}</p>
<p>${data.Plot}</p>
`
}