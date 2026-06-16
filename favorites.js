let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

renderFavorites();
function renderFavorites()
{
    const container = $("#favoritesContainer");

    container.empty();
    if(favorites.length === 0)
    {
        container.html(
        "<h2>Обране порожнє</h2>"
        );
        return;
    }

    favorites.forEach(product =>
    {
        container.append(`
        <div class="cartItem">
            <img src="${product.image}">
            <div class="cartInfo">
                <h3>${product.title}</h3>
                <p>
                    ${product.price} грн
                </p>
            </div>
            <button
                class="removeFavorite"
                data-id="${product.id}"
                data-image="${product.image}">
                Видалити
            </button>
        </div>
        `);
    });
}

$(document).on("click", ".removeFavorite", function()
{
    const id = $(this).data("id");
    const image = $(this).data("image");
    favorites = favorites.filter(item =>
        !(
            item.id == id &&
            item.image == image
        )
    );

    localStorage.setItem("favorites", JSON.stringify(favorites));

    renderFavorites();
});