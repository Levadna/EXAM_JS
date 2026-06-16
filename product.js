let product = null;
$(function()
{
    const productId =
    Number(localStorage.getItem("selectedProduct"));
    $.getJSON("products.json", function(data)
    {
        product = data.find(p => p.id === productId);
        renderProduct();
        $("#favoriteBtn")
        .prop("disabled", false);
                loadReviews();
            });
});

function renderProduct()
{
    $("#productImage").html(`
        <img src="${product.image}">
    `);
    $("#title").text(product.title);
    $("#price").text( product.price + " грн" );
    $("#description").text( product.description );
    if(product.colors)
    {
        product.colors.forEach(color =>
        {
            $("#colorSelect").append(`
                <option value="${color.image}">
                    ${color.name}
                </option>
            `);
    });
    }
}

$("#addToCart").click(function()
{
    let cart = JSON.parse( localStorage.getItem("cart")) || [];

    const size = $("#size").val();
    const selectedColor = $("#colorSelect").val();
    const existing = cart.find(item =>
        item.id === product.id &&
        item.size === size &&
        item.image === selectedColor
    );
    if(existing)
    {
        existing.qty++;
    }
    else
    {
        cart.push({
            id: product.id,
            title: product.title,
            price: product.price,
            image: $("#colorSelect").val(),
            size: size,
            qty: Number($("#qty").val())
        });
    }

    localStorage.setItem( "cart", JSON.stringify(cart) );
    alert("Товар додано в кошик");
});


$(document).on("click", "#favoriteBtn", function()
{
    if(!product)
    {
        alert("Товар ще не завантажився");
        return;
    }

    let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

    const selectedColor = $("#colorSelect").val();
    const exists = favorites.find( item =>
        item.id === product.id &&
        item.image === selectedColor
    );

    if(exists)
    {
        alert("Вже в обраному");
        return;
    }
    favorites.push({
        id: product.id,
        title: product.title,
        price: product.price,
        image: selectedColor
    });

    localStorage.setItem("favorites", JSON.stringify(favorites));
    alert("Додано в обране");
});

$("#sendReview").click(function()
{
    const text = $("#reviewText").val();
    if(!text)
    {
        return;
    }

    let reviews = JSON.parse(
        localStorage.getItem("reviews_" + product.id)) || [];

    //!
    reviews.push({
    text:text,
    rating:Number( $("#reviewRating").val())
});

    localStorage.setItem("reviews_" + product.id, JSON.stringify(reviews));
    loadReviews();
});

function loadReviews()
{
    const reviews = JSON.parse(localStorage
        .getItem("reviews_" + product.id)) || [];

    $("#reviews").empty();
    reviews.forEach(review =>
    {
        $("#reviews").append(`
        <div class="review">
            <b>
            ${"★".repeat(review.rating)}
            </b>
            <p>
                ${review.text}
            </p>
        </div>
        `);
    });
    let avg = 0;
    if(reviews.length)
    {
        avg = reviews.reduce((sum, r) =>
        sum + r.rating, 0) / reviews.length;
    }

    $("#rating").text("★ " + avg.toFixed(1));
}

$("#tryOnBtn").click(function()
{
    localStorage.setItem("tryonItem", JSON.stringify(product));

    location.href = "tryon.html";
});

$("#colorSelect").change(function()
{
    $("#productImage img")
    .attr("src", $(this).val());
});


//----------------------------------------------
$("#printBtn").click(function()
{
    localStorage.setItem( "printProduct", JSON.stringify({
            title: product.title,
            image: $("#colorSelect").val(),
            price: product.price
        })
    );

    location.href = "prints.html";
});