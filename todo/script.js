// function handleadd() {
//     let intvalue = document.querySelector("input").value
//     let NewLi = "<li>" + intvalue + "</li>"
//     document.querySelector("ul").innerHTML += NewLi
//     alert(NewLi+ " added on the list");
// }



function handleadd() {
    let inputvalue = document.querySelector("input").value
    let newLi = "<li>" + inputvalue + "</li>"
    document.querySelector("ul").innerHTML += newLi
}