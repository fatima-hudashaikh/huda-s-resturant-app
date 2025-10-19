var menuItems = [
      {
       name: "Pancakes", 
       category: "Breakfast",
       img: "https://cdn.pixabay.com/photo/2017/05/07/08/56/pancakes-2291908_1280.jpg" 
      },
      {
       name: "Omelette",
       category: "Breakfast", 
       img: "images (3).jpeg" 
      },
      {name:"Paratha & Chai",
        category:"Breakfast",
        img:"images (4).jpeg"
      },
      {name:"Halwa Puri",
        category:"Breakfast",
        img:"sddefault.jpg"
      },

      {name:"French Toast",
        category:"Breakfast",
        img:"french-toast-recipe.jpg"
      },
      


      {
         name: "Burger", 
         category: "Lunch", 
         img: "https://cdn.pixabay.com/photo/2014/10/23/18/05/burger-500054_1280.jpg"
     },
    { 
      name: "Pizza", 
      category: "Lunch", 
      img: "https://cdn.pixabay.com/photo/2017/12/09/08/18/pizza-3007395_1280.jpg" 
    },
    {
      name:"Chicken Karahi",
      category:"Lunch",
      img:"Chicken-Karahi-847828f.jpg"
    },
    {
      name:"Daal Chawal",
      category:"Lunch",
      img:"images.jpeg"
    },
    { 
      name: "chicken biryani", 
      category: "Lunch", 
      img: "images (1).jpeg" 
    },
    {
      name:"Mixed Vegetable ",
      category:"Lunch",
      img:"images (2).jpeg"
    },
    {
         name: "Steak", 
         category: "Dinner", 
         img: "Perfect-Pan-Seared-Ribeye-Steak.jpg" 
      },
    {
         name: "Pasta", 
         category: "Dinner", 
         img: "images (5).jpeg" 
        },
        {
         name: "Fried Fish", 
         category: "Dinner", 
         img: "images (6).jpeg" 
      },
    {
         name: "Chicken Handi", 
         category: "Dinner", 
         img: "75543821.avif" 
        },{
         name: "Paya", 
         category: "Dinner", 
         img: "images (7).jpeg" 
      },
    {
         name: "Nihari", 
         category: "Dinner", 
         img: "images (8).jpeg" 
        }
    ];

    var menuContainer = document.getElementById("menu");

    function showMenu(items) {
      menuContainer.innerHTML = "";
      items.forEach(item => {
       var div = document.createElement("div");
        div.classList.add("item");
        div.innerHTML = `
          <img src="${item.img}" >
          <h3>${item.name}</h3>
          <p>${item.category}</p>
        `;
        menuContainer.appendChild(div);
      });
    }

    function filterItems(category) {
      if (category === "All") {
        showMenu(menuItems);
      } else {
        var filtered = menuItems.filter(item => item.category === category);
        showMenu(filtered);
      }
    }

    
    showMenu(menuItems);
 