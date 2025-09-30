let inpt = document.querySelector("#inputtask");
let addbtn = document.querySelector("#addbtn");
let orderlist = document.querySelector("ol");
let listsection = document.querySelector("#listsection");

addbtn.addEventListener("click", function () {
  let textbucket = inpt.value;
  if (textbucket.trim() === "") 
    return;
  if (orderlist.children.length >= 8) {
    alert(" you can only 8 task in todo list ");
    return;
  }
  let li = document.createElement("li");
  li.innerHTML = textbucket;
  orderlist.append(li);
  let dltbtn = document.createElement("button");
  dltbtn.innerHTML = "X";
  li.appendChild(dltbtn);
  dltbtn.addEventListener("click", function () {
    li.remove();
  });
  inpt.value = "";
});
