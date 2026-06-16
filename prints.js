let selectedPrint = null;
const shirt = document.getElementById("shirt");
const shirtArea = document.getElementById("shirtArea");

const product = JSON.parse( localStorage.getItem("printProduct"));

shirt.src = product.image;

document.querySelectorAll(".printItem").forEach(item =>
{
    item.draggable = true;
    item.addEventListener("dragstart",
    function(event)
    {
        event.dataTransfer.setData("image", this.src
        );
    });
});

shirtArea.addEventListener("dragover", function(event)
{
    event.preventDefault();
});

shirtArea.addEventListener("drop", function(event)
{
    event.preventDefault();
    const image = event.dataTransfer.getData("image");

    const print = document.createElement("img");

    print.src = image;

    print.className = "print";
    print.style.width = "80px";
    print.style.height ="80px";

    print.style.left = event.offsetX - 50 + "px";
    print.style.top = event.offsetY - 50 + "px";

    print.draggable = false;
    shirtArea.append(print);

    makeMovable(print);
});

function makeMovable(element)
{
    let dragging = false;

    let shiftX;
    let shiftY;

    element.addEventListener("mousedown", function(event)
    {
        dragging = true;
        shiftX = event.offsetX;
        shiftY = event.offsetY;
    });

    document.addEventListener( "mousemove", function(event)
    {
        if(!dragging)
        {
            return;
        }

        const rect = shirtArea.getBoundingClientRect();

        element.style.left = event.clientX - rect.left - shiftX + "px";

        element.style.top = event.clientY - rect.top - shiftY + "px";
    });

    document.addEventListener("mouseup", function()
    {
        dragging = false;
    });

    element.addEventListener("mousedown", function(event)
    {
        selectedPrint = element;
        widthRange.value = parseInt(element.style.width) || 80;
        heightRange.value = parseInt(element.style.height) || 80;

        dragging = true;
        shiftX = event.offsetX;
        shiftY = event.offsetY;
    });

    element.addEventListener("dblclick", function()
    {
        element.remove();
    });
}

widthRange.oninput = function()
{
    if(selectedPrint)
    {
        selectedPrint.style.width = this.value + "px";
    }
};

heightRange.oninput = function()
{
    if(selectedPrint)
    {
        selectedPrint.style.height = this.value + "px";
    }
};

//!!!!
document.getElementById("saveDesign").onclick = function()
{
    html2canvas( document.getElementById( "shirtArea"))
    .then(canvas =>
    {
        const image =
        canvas.toDataURL("image/png");
        let cart = JSON.parse(localStorage.getItem("cart")) || [];

        cart.push({
            id: Date.now(),
            title:
            product.title +
            " + принт",
            image: image,
            price:
            product.price + 200,
            qty: 1,
            size: "M"
        });

        localStorage.setItem("cart", JSON.stringify(cart));

        alert("Товар додано в кошик");
    });
};