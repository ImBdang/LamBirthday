prevBtn = document.getElementById("prev_btn");
nextBtn = document.getElementById("next_btn");
book = document.getElementById("book");

paper1 = document.getElementById("p1");
paper2 = document.getElementById("p2");
paper3 = document.getElementById("p3");

prevBtn.addEventListener("click", goPrevPage);
nextBtn.addEventListener("click", goNextPage);

curLocation = 1;
numOfPapers = 3;
maxLocation = numOfPapers + 1;

function openBook(){
    book.style.transform = "translateX(50%)";
    prevBtn.style.transform = "translateX(-180px)";
    nextBtn.style.transform = "translateX(180px)";
}

function closeBook(isAtStart){
    if (isAtStart) {
        book.style.transform = "translateX(0%)";
    }
    else{
        book.style.transform = "translateX(100%)";
    }

    prevBtn.style.transform = "translateX(0px)";
    nextBtn.style.transform = "translateX(0px)";
}

function goNextPage(){
    if (curLocation < maxLocation) {
        switch  (curLocation) {
            case 1:
                openBook();
                paper1.classList.add("flipped");
                paper1.style.zIndex = 1;
                break;
            case 2:
                paper2.classList.add("flipped");
                paper2.style.zIndex = 2;
                break;
            case 3:
                closeBook(false);
                paper3.classList.add("flipped");
                paper3.style.zIndex = 3;
                break;
            default:
                console.log("Invalid page number");
                break;
        }
        curLocation++;
    }
}

function goPrevPage(){
    if (curLocation > 1) {
        switch  (curLocation) {
            case 2:
                closeBook(true);
                paper1.classList.remove("flipped");
                paper1.style.zIndex = 3;
                break;
            case 3:
                paper2.classList.remove("flipped");
                paper2.style.zIndex = 2;
                break;
            case 4:
                openBook();
                paper3.classList.remove("flipped");
                paper3.style.zIndex = 1;
                break;
            default:
                console.log("Invalid page number");
                break;
        }
        curLocation--;
    }
}


console.log("Book script loaded successfully");