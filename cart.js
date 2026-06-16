let cart = JSON.parse(localStorage.getItem("cart") ) || [];
renderCart();
function renderCart()
{
    const container = $("#cartItems");
    container.empty();
    let total = 0;
    cart.forEach(item =>
    {
        total += item.price * item.qty;
        container.append(`
        <div class="cartItem">
            <img src="${item.image}">
            <div class="cartInfo">
                <h3>${item.title}</h3>
                ${item.isNew ? '<span class="newBadge">Новинка</span>' : '' }
                <p>
                    Розмір:
                    ${item.size}
                </p>
                <p>
                    Кількість:
                    ${item.qty}
                </p>
                <p>
                    ${item.price} грн
                </p>
            </div>
            <button
                class="removeBtn"
                data-id="${item.id}"
                data-size="${item.size}"
                data-image="${item.image}"
            >
                Видалити
            </button>
        </div>
        `);
    });
    $("#total").text(total);
}

$(document).on(
"click",
".removeBtn",
function()
{
    const id = $(this).data("id");
    const size = $(this).data("size");
    const image = $(this).data("image");
    const item = cart.find( p =>
        p.id == id &&
        p.size == size &&
        p.image == image
    );

    if(!item)
    {
        return;
    }
    if(item.qty > 1)
    {
        item.qty--;
    }
    else
    {
        cart = cart.filter( p =>
        !(
            p.id == id &&
            p.size == size &&
            p.image == image
        )
        );
    }
    localStorage.setItem( "cart", JSON.stringify(cart) );
    renderCart();
});
$("#clearCart").click(function()
{
    cart = [];
    localStorage.removeItem("cart");
    renderCart();
});