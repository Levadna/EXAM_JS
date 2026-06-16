let products = [];
let currentMaxPrice = 5000;
let currentCategory = "all";
let currentGender = "all";
let currentSort = "default";
let currentSearch = "";

$(function()
{
    $.getJSON("products.json", function(data)
{
    products = data;
    const profile = JSON.parse( localStorage.getItem("profile") );

    //--------------------------------
    if(profile)
    {
        const recommended = products.filter(p => p.gender === profile.gender);
        console.log(recommended);
    }
    //--------------------------------
    renderProducts(products);
});
});

function renderProducts(arr)
{
    const container = $("#products");
    container.empty();
    arr.forEach(product =>
    {
        container.append(`
        <div class="product">
            <img src="${product.image}">
            <div class="productInfo">
                <h3>${product.title}</h3>
                ${product.isNew ? '<span class="newBadge">Новинка</span>' : '' }
                ${product.sale ? '<span class="saleBadge">Акція</span>' : '' }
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
    $(".product").hide().fadeIn(500);
}
$("#search").on("input", function()
{
    currentSearch = $(this).val();
    applyFilters();
});

$(document).on( "click", ".categoryBtn", function()
{
    const category = $(this).data("category");
    const gender =$(this).data("gender");

    if(category)
    {
        currentCategory = category;
    }

    if(gender)
    {
        currentGender = gender;
    }

    applyFilters();
});

$(document).on( "click", ".detailsBtn", function()
{
    const id = $(this).data("id");
    localStorage.setItem( "selectedProduct", id);

    location.href = "product.html";
});

function applyFilters()
{
    let filtered = [...products];
    if(currentGender !== "all")
    {
        filtered = filtered.filter( p => p.gender === currentGender);
    }

    if(currentCategory !== "all")
    {
        filtered = filtered.filter(p => p.category === currentCategory);
    }

    if(currentSearch)
    {
        filtered = filtered.filter(p => p.title
            .toLowerCase()
            .includes(currentSearch.toLowerCase()));
    }
    filtered = filtered.filter(p => p.price <= currentMaxPrice );

    if(currentSort === "cheap")
    {
        filtered.sort( (a,b) => a.price - b.price);
    }

    if(currentSort === "expensive")
    {
        filtered.sort((a,b) => b.price - a.price);
    }
    renderProducts(filtered);
}


$(document).on("click", ".genderBtn", function()
{
    const gender = $(this).data("gender");

    if(currentGender === gender)
    {
        currentGender = "all";
        $(".genderBtn").removeClass("active");
    }
    else
    {
        currentGender = gender;
        $(".genderBtn").removeClass("active");
        $(this).addClass("active");
    }
    applyFilters();
});

$("#sortProducts").change(function()
{
    currentSort = $(this).val();
    applyFilters();
});

$("#maxPrice").on( "input", function()
{
    currentMaxPrice = Number($(this).val());

    $("#priceValue").text(currentMaxPrice + " грн");
    applyFilters();
});