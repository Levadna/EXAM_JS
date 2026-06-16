//Лічильник
$(function () {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    $("#cartCount").text(cart.length);

    let favorites = JSON.parse( localStorage.getItem("favorites")) || [];
    $("#favCount").text(favorites.length);

    const cartCount = cart.reduce( (sum, item) =>
                sum + item.qty, 0);
    $("#cartCount").text(cartCount);
});