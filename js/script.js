const studentList = document.querySelector("#studentList");
const paginationList = document.querySelector("#paginationList");
const searchInput = document.querySelector('#studentSearch');

const studentsPerPage = 6;
let currentList = data;


function showPage(list, page) {
   const start = (page * studentsPerPage) - studentsPerPage;
   const end = (page * studentsPerPage) - 1;

   studentList.innerHTML = "";

   for (let i = 0; i < list.length; i++) {
      if (i >= start && i <= end) {
         const html = `
            <li class="student-item cf">
               <div class="student-details">
                  <img class="avatar" src="${list[i].picture.thumbnail}" alt="Profile Picture">
                  <h3>${list[i].name.title} ${list[i].name.first} ${list[i].name.last}</h3>
                  <span class="email">${list[i].email}</span>
               </div>
               <div class="joined-details">
                  <span class="date">Joined ${list[i].registered.date}</span>
               </div>
            </li>
         `;

         studentList.insertAdjacentHTML("beforeend", html);
      }
   }
}



function addPagination(list) {
   currentList = list;
   const numberOfButtons = Math.ceil(list.length / studentsPerPage);
   paginationList.innerHTML = "";

   for (let i = 1; i <= numberOfButtons; i++) {
      const html = `
         <li>
            <button type="button">${i}</button>
         </li>
      `;
      paginationList.insertAdjacentHTML("beforeend", html);
   }

   const firstButton = paginationList.querySelector("button");
   if (firstButton) {
      firstButton.classList.add("active");
   }
}

paginationList.addEventListener("click", (e) => {
   const button = e.target.closest("button");
   if (!button) return;

   const activeButton = paginationList.querySelector(".active");
   if (activeButton) {
      activeButton.classList.remove("active");
   }
   button.classList.add("active");

   showPage(currentList, Number(button.textContent));
});

searchInput.addEventListener("keyup", () => {
   const newData = [];
   const userInput = searchInput.value.toLowerCase();

   for (let i = 0; i < data.length; i++) {
      const studentName = `${data[i].name.title} ${data[i].name.first} ${data[i].name.last}`.toLowerCase();

      if (studentName.includes(userInput)) {
         newData.push(data[i]);
      }
   }

   if (newData.length > 0) {
      addPagination(newData);
      showPage(newData, 1);
   } else {
      studentList.innerHTML = "<h3>No Results Found...</h3>";
      paginationList.innerHTML = "";
   }
});

addPagination(data);
showPage(data, 1);
