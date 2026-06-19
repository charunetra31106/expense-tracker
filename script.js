const form = document.getElementById("expenseForm");
const list = document.getElementById("list");

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

form.addEventListener("submit", function(e){
    e.preventDefault();

    const title = document.getElementById("title").value;
    const amount = Number(document.getElementById("amount").value);
    const type = document.getElementById("type").value;

    transactions.push({
        title,
        amount,
        type
    });

    saveData();

    form.reset();
});

function saveData(){
    localStorage.setItem("transactions",JSON.stringify(transactions));
    display();
}

function display(){

    list.innerHTML="";

    let income=0;
    let expense=0;

    transactions.forEach((item,index)=>{

        const li=document.createElement("li");

        li.innerHTML=`
        ${item.title} (${item.type}) - ₹${item.amount}
        <button class="delete" onclick="removeItem(${index})">Delete</button>
        `;

        list.appendChild(li);

        if(item.type==="income")
            income+=item.amount;
        else
            expense+=item.amount;
    });

    document.getElementById("income").innerText="₹"+income;
    document.getElementById("expense").innerText="₹"+expense;
    document.getElementById("balance").innerText="₹"+(income-expense);
}

function removeItem(index){
    transactions.splice(index,1);
    saveData();
}

display();