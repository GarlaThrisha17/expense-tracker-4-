let income = 0;
let expenses = [];

const mainContent = document.getElementById("mainContent");
const incomeDisplay = document.getElementById("incomeDisplay");
const expenseDisplay = document.getElementById("expenseDisplay");
const balanceDisplay = document.getElementById("balanceDisplay");
const expenseList = document.getElementById("expenseList");

function setIncome() {
    const incomeInput = document.getElementById("incomeInput").value;

    if (incomeInput === "" || incomeInput <= 0) {
        alert("Please enter valid income");
        return;
    }

    income = Number(incomeInput);
    mainContent.style.display = "block";
    updateUI();
}

document.getElementById("expenseForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const title = document.getElementById("title").value;
    const amount = Number(document.getElementById("amount").value);

    expenses.push({ title, amount });
    this.reset();
    updateUI();
});

function deleteExpense(index) {
    expenses.splice(index, 1);
    updateUI();
}

function updateUI() {
    expenseList.innerHTML = "";
    let totalExpense = 0;

    expenses.forEach((expense, index) => {
        totalExpense += expense.amount;

        const li = document.createElement("li");
        li.innerHTML = `${expense.title} - ₹${expense.amount}
        <button onclick="deleteExpense(${index})">X</button>`;
        expenseList.appendChild(li);
    });

    const balance = income - totalExpense;

    incomeDisplay.textContent = "Income: ₹" + income;
    expenseDisplay.textContent = "Total Expenses: ₹" + totalExpense;
    balanceDisplay.textContent = "Balance: ₹" + balance;

    updateChart();
}

let chart;

function updateChart() {

    // Each expense becomes one slice
    const labels = expenses.map(exp => exp.title);
    const data = expenses.map(exp => exp.amount);

    if (chart) chart.destroy();

    const ctx = document.getElementById("expenseChart").getContext("2d");

    chart = new Chart(ctx, {
        type: "pie",
        data: {
            labels: labels,
            datasets: [{
                data: data,
                backgroundColor: generateColors(data.length)
            }]
        }
    });
}

// Auto-generate colors for any number of expenses
function generateColors(count) {
    const colors = [];
    for (let i = 0; i < count; i++) {
        const randomColor = `hsl(${Math.random() * 360}, 70%, 60%)`;
        colors.push(randomColor);
    }
    return colors;
}
