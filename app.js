const ul = document.getElementById("container");
const msearch = document.getElementById("search");
const foodList = [
    {
        id : 1,
        foodName : "Anda Paratha",
        type : "Breakfast",
    },
    {
        id : 2,
        foodName : "Paratha",
        type : "Dinner",
    },
    {
        id : 3,
        foodName : "Biryani",
        type : "Lunch",
    },
    {
        id : 4,
        foodName : "Aloo Paratha",
        type : "Breakfast",
    },
    {
        id : 5,
        foodName : "Zinger",
        type : "Dinner",
    },
    {
        id : 6,
        foodName : "Daal Roti",
        type : "Lunch",
    },
]

const foodmenue = (foodtype)=>{
if(foodtype == 'all'){ 
    ul.innerHTML = foodList.map((item)=>{
        return `<li> ${item.foodName}</li>`;
    }).join("");
}
else{
    ul.innerHTML = foodList.filter((item)=>{
        return item.type == foodtype;
    }).map((item)=>{
        return `<li> ${item.foodName}</li>`;
    }).join("");
}

}

const foodsearch = (msearch)=>{
    let searchFood = msearch.value.toLowerCase();
    const filterf = foodList.filter((item)=>{
        return item.foodName.toLowerCase().includes(searchFood);
    })
    ul.innerHTML = filterf.map((item)=>{
        return `<li>${item.foodName}</li>`
    }).join("");
}
