var update=document.getElementById("update")
var name1=document.getElementById("name1")
var age1=document.getElementById("age1")
var email1=document.getElementById("email1")

var select1=document.getElementById("select1")

var table=document.getElementById("table")




function upt(event)
{
    event.preventDefault();
   var selected = document.querySelector('input[name="Gender"]:checked')
   var row = table.insertRow(-1);

var cell1 = row.insertCell(0);
var cell2 = row.insertCell(1);
var cell3 = row.insertCell(2);
var cell4 = row.insertCell(3);
var cell5 = row.insertCell(4)
var cell6 = row.insertCell(5);
        


cell1.innerHTML = name1.value;
cell2.innerHTML = age1.value; 
cell3.innerHTML = selected.value;
cell4.innerHTML = select1.value;
cell5.innerHTML = email1.value;
cell6.innerHTML = "<button id='dl1' onclick='del(event)'>Delete</button>"


}
function del(event){
    
    event.target.parentElement.parentElement.remove();
    
}

