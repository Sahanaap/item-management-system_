const API = "http://localhost:5000/api/items";

let currentPurchase = [];


function addItem() {

    const name = document.getElementById("itemName").value;
    const type = document.getElementById("itemType").value;
    const date = document.getElementById("purchaseDate").value;
    const stock = document.getElementById("stockAvailable").checked;

    if (!name || !type || !date) {
        alert("Please fill all fields");
        return;
    }

    currentPurchase.push({
        name,
        item_type_id: Number(type),
        purchase_date: date,
        stock_available: stock
    });

    renderCurrentPurchase();

    document.getElementById("itemName").value = "";
    document.getElementById("itemType").value = "";
    document.getElementById("purchaseDate").value = "";
    document.getElementById("stockAvailable").checked = false;
}


function renderCurrentPurchase() {

    const table = document.getElementById("purchaseItemsTable");
    table.innerHTML = "";

    currentPurchase.forEach(item => {

        table.innerHTML += `
            <tr>
                <td>${item.name}</td>
                <td>${item.item_type_id}</td>
                <td>${item.purchase_date}</td>
                <td>${item.stock_available ? "Yes" : "No"}</td>
            </tr>
        `;
    });
}

async function savePurchase() {

    if (currentPurchase.length === 0) {
        alert("No items to save");
        return;
    }

    const res = await fetch("http://localhost:5000/api/purchase", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            items: currentPurchase
        })
    });

    const data = await res.json();

    alert(data.message);

    currentPurchase = [];
    renderCurrentPurchase();
    loadItems();
}


async function loadItems() {

    const res = await fetch(API);
    const data = await res.json();

    const table = document.getElementById("itemTable");
    table.innerHTML = "";

    data.forEach(item => {

        table.innerHTML += `
            <tr>
                <td>${item.name}</td>
                <td>${item.type_name}</td>
                <td>${item.purchase_date}</td>
                <td>${item.stock_available ? "Yes" : "No"}</td>
                <td>
                    <button onclick="deleteItem(${item.id})">Delete</button>
                </td>
            </tr>
        `;
    });
}


async function deleteItem(id) {

    await fetch(`${API}/${id}`, {
        method: "DELETE"
    });

    loadItems();
}


loadItems();