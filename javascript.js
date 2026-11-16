let button = document.querySelectorAll('button');


function changeDisplay(hovered) {
    let modal = hovered.nextElementSibling;
    modal.style.display = 'block';
}
function revertDisplay(left) {
    let modal = left.nextElementSibling;
    modal.style.display = "none";
}

function reportSelection(clicked) {
    let holder = clicked.parentElement;
    let type = holder.previousElementSibling;
    let selection = `${type.innerText} ${clicked.innerText}`
    console.log(selection);
}