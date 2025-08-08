let expensesarray = JSON.parse(localStorage.getItem("expensesarray")) || [];

function addToExpenses() {
    let name = document.getElementById("itemName").value;
    let price = parseFloat(document.getElementById("itemPrice").value);
    let category = document.getElementById("itemCatogorie").value;

    if (name && !isNaN(price) && category) {
        expensesarray.push({ 
            itemName: name, 
            itemPrice: price, 
            itemCatogorie: category,
            timestamp: new Date().toLocaleString()
        });
        localStorage.setItem("expensesarray", JSON.stringify(expensesarray));
        displayExpenses();
        addTotalExpenses();
        document.getElementById("itemName").value = '';
        document.getElementById("itemPrice").value = '';
        document.getElementById("itemCatogorie").selectedIndex = 0;
    }
}

function displayExpenses() {
    let tableBody = document.getElementById("expensesTableBody");
    tableBody.innerHTML = "";
    
    expensesarray.forEach((expense, index) => {
        let row = `
            <tr>
                <td>${expense.itemName}</td>
                <td>₹${expense.itemPrice.toFixed(2)}</td>
                <td>${expense.itemCatogorie}</td>
                <td>${expense.timestamp || 'N/A'}</td>
                <td>
                    <button class="delete-btn" onclick="deleteExpense(${index})">Delete</button>
                </td>
            </tr>
        `;
        tableBody.innerHTML += row;
    });
}

function deleteExpense(index) {
    expensesarray.splice(index, 1);
    localStorage.setItem("expensesarray", JSON.stringify(expensesarray));
    displayExpenses();
    addTotalExpenses();
}

function addTotalExpenses() {
    let total = expensesarray.reduce((sum, expense) => sum + parseFloat(expense.itemPrice || 0), 0);
    document.getElementById("totalExpenses").textContent = `₹${total.toFixed(2)}`;
}

window.onload = function() {
    displayExpenses();
    addTotalExpenses();
};

/* Add this CSS to your separate CSS file (e.g., style.css) */