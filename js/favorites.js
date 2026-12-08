function getFavorites(){
    return JSON.parse(localStorage.getItem("favorites")) || []
}


// -------------------------------------------------------------

// function addFavorites(movie){
function addFavorites(){

    console.log("favorits")
    // const favorites = getFavorites()

    // const exist = favorites.some(item => item.id === movie.id)

    // if (exist) return

    // favorites.push(movie)

    // localStorage.setItem("favorites", JSON.stringify(favorites))
}
