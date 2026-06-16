$.getJSON( "products.json", function (products) {
        const news = products.filter(p => p.isNew);
        news.forEach(product => { $("#newProducts").append(`
        <div class="product">
            <img src="${product.image}">
            <div class="productInfo">
                <h3>${product.title}</h3>
                <span class="newBadge">
                    Новинка
                </span>
                <div class="price">
                    ${product.price} грн
                </div>
                <button
                    class="detailsBtn"
                    data-id="${product.id}" >
                    Детальніше
                </button>
            </div>
        </div>
        `);
        });
    });

$(".detailsBtn").click(function () {
    localStorage.setItem( "selectedProduct", $(this).data("id") );
    location.href = "product.html";
});

$(document).on("click", ".detailsBtn", function () {
    const id = $(this).data("id");
    localStorage.setItem("selectedProduct", id);

    location.href = "product.html";
});