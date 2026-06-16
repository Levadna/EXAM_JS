const catalog = document.getElementById("catalogItems");
const preview = document.getElementById("preview");
const mannequin =document.getElementById("mannequin");
const mannequinGender = document.getElementById("mannequinGender");
let selectedItem = null;

function loadCatalog(gender)
{
    catalog.innerHTML = "";
    fetch("products.json")
    .then(response => response.json())
    .then(products =>
    {
        const filtered =
        products.filter(
        p => p.gender === gender
        );

        filtered.forEach(product =>
        {
            const div = document.createElement("div");
            div.className = "catalogItem";
            let colorsHtml = "";

if(product.colors)
{
    product.colors.forEach(color =>
    {
        colorsHtml +=
        `
        <img
            class="colorItem"
            src="${color.image}"
            data-image="${color.image}"
        >
        `;
    });
}
else
{
    colorsHtml =
    `
    <img
        class="colorItem"
        src="${product.image}"
        data-image="${product.image}"
    >
    `;
}

div.innerHTML =
`
    <p>${product.title}</p>
    ${colorsHtml}
`;
         
div
.querySelectorAll(".colorItem")
.forEach(img =>
{
    img.draggable = true;
    img.addEventListener(
    "dragstart",
    function(event)
    {
        event.dataTransfer.setData(
            "image",
            this.dataset.image
        );
    });
});

            // div.draggable = true;

            // div.addEventListener(
            // "dragstart",
            // function(event)
            // {
            //     event.dataTransfer.setData(
            //     "image",
            //     product.image
            //     );
            // });
            catalog.append(div);
        });
    });
}

function loadSavedOutfit()
{
    const saved = JSON.parse( localStorage.getItem("savedOutfit_" + mannequinGender.value)
);

    if(!saved)
    {
        return;
    }

    saved.forEach(item =>
    {
        const clothes =
        document.createElement("img");

        clothes.src = item.image;
        clothes.className = "clothes";
        clothes.style.left = item.left;
        clothes.style.top = item.top;
        clothes.style.width = item.width;
        clothes.style.height = item.height;
        clothes.draggable = false;
        preview.append(clothes);

        makeMovable(clothes);
    });
}

function changeMannequin()
{
    if(mannequinGender.value === "male")
    {
        mannequin.src = "img/male-mannequin.jpg";
    }
    else
    {
        mannequin.src = "img/female-mannequin.png";
    }
}

mannequinGender.onchange = function()
{
    document.querySelectorAll(".clothes")
    .forEach(item => item.remove());

    changeMannequin();

    loadCatalog(mannequinGender.value);

    loadSavedOutfit();
    renderSavedOutfits();
}

preview.addEventListener("dragover", function(event)
{
    event.preventDefault();
});

preview.addEventListener( "drop", function(event)
{
    event.preventDefault();
    const image = event.dataTransfer.getData("image");
    console.log(image);

    const clothes =
    document.createElement("img");
    clothes.src = image;
    clothes.draggable = false;
    clothes.className =
    "clothes";

    clothes.style.width = "150px";
    clothes.style.height = "150px";

    clothes.style.left = event.offsetX - 75 + "px";
    clothes.style.top = event.offsetY - 75 + "px";

    preview.append(clothes);
    makeMovable(clothes);
});

function makeMovable(element)
{
    let dragging = false;

    let shiftX;
    let shiftY;

    element.addEventListener("mousedown", function(event)
    {
        selectedItem = element;

        document.getElementById("widthRange").value =
        parseInt(element.style.width);

        document.getElementById("heightRange").value =
        parseInt(element.style.height); 

        dragging = true;
        shiftX = event.offsetX;
        shiftY = event.offsetY;
    });

    document.addEventListener("mousemove", function(event)
    {
        if(!dragging)
        {
            return;
        }
        const rect = preview.getBoundingClientRect();

        element.style.left = event.clientX - rect.left - shiftX + "px";

        element.style.top = event.clientY - rect.top - shiftY + "px";
    });

    document.addEventListener( "mouseup", function()
    {
        dragging = false;
    });

    element.addEventListener("dblclick", function()
    {
        element.remove();
    });
}

widthRange.oninput = function()
{
    if(selectedItem)
    {
        selectedItem.style.width = this.value + "px";
    }
};

heightRange.oninput = function()
{
    if(selectedItem)
    {
        selectedItem.style.height = this.value + "px";
    }
};

deleteItem.onclick = function()
{
    if(selectedItem)
    {
        selectedItem.remove();
        selectedItem = null;
    }
};
saveOutfit.onclick = function()
{
    const name = prompt("Введіть назву образу");

    if(!name)
    {
        return;
    }

    const clothesList = [];

    document.querySelectorAll(".clothes").forEach(item =>
    {
        clothesList.push({
            image:item.src,
            left:item.style.left,
            top:item.style.top,
            width:item.style.width,
            height:item.style.height
        });
    });

    let outfits = JSON.parse( localStorage.getItem("savedOutfits" + mannequinGender.value,)) || [];

    outfits.push({ name:name, items:clothesList });

    localStorage.setItem("savedOutfits" + mannequinGender.value, JSON.stringify(outfits));

    renderSavedOutfits();
    alert("Образ збережено");
};

document.addEventListener("click", function(event)
{
    if(
        event.target.classList.contains("outfitBtn"
        )
    )
    {
        const index = event.target.dataset.index;

        const outfits = JSON.parse(localStorage.getItem("savedOutfits" + mannequinGender.value,)
        ) || [];

        const outfit =
        outfits[index];

        document
        .querySelectorAll(".clothes")
        .forEach(item =>
        item.remove());

        outfit.items.forEach(item =>
        {
            const clothes = document.createElement("img");

            clothes.src = item.image;
            clothes.className = "clothes";
            clothes.style.left = item.left;
            clothes.style.top = item.top;
            clothes.style.width = item.width;
            clothes.style.height = item.height;

            preview.append(clothes);

            makeMovable(clothes);
        });
    }
});

document.addEventListener("click", function(event)
{
    if(event.target.classList.contains("deleteOutfit"))
    {
        const index = event.target.dataset.index;
        let outfits = JSON.parse( localStorage.getItem("savedOutfits" + mannequinGender.value,)
        ) || [];

        outfits.splice(index,1);
        localStorage.setItem("savedOutfits" + mannequinGender.value, JSON.stringify(outfits)
        );
        renderSavedOutfits();
    }
});

function renderSavedOutfits()
{
    const container = document.getElementById("savedOutfits");
    container.innerHTML = "";
    const outfits = JSON.parse(localStorage.getItem("savedOutfits" + mannequinGender.value,)) || [];

    outfits.forEach(
    (outfit,index) =>
    {
        const div =document.createElement("div");

        div.innerHTML =
        `
        <button
            class="outfitBtn"
            data-index="${index}"
        >
            ${outfit.name}
        </button>

        <button
            class="deleteOutfit"
            data-index="${index}"
        >
            ✖
        </button>
        `;

        container.append(div);
    });
}

changeMannequin();
loadCatalog("female");
renderSavedOutfits();