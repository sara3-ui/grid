let container = document.querySelector(".container");
let gridButton = document.getElementById("submit-grid");
let clearGridButton = document.getElementById("clear-grid");
let gridWidth = document.getElementById("width-range");
let gridHeight = document.getElementById("height-range");
let colorButton = document.getElementById("color-input");
let eraseBtn = document.getElementById("erase-btn");
let paintBtn = document.getElementById("paint-btn");
let widthValue = document.getElementById("width-value");
let heightValue = document.getElementById("height-value");
let draw = false;
let erase = false;
function createGrid() {
    container.innerHTML = ""; 
    const rows = parseInt(gridHeight.value);
    const cols = parseInt(gridWidth.value);
    for (let i = 0; i < rows; i++) {
        const row = document.createElement("div");
        row.classList.add("gridRow");
        for (let j = 0; j < cols; j++) {
            const col = document.createElement("div");
            col.classList.add("gridCol");
            col.addEventListener("mousedown", () => {
                draw = true;
                col.style.backgroundColor = erase ? "transparent" : colorButton.value;
            });

            col.addEventListener("mousemove", (e) => {
                if (draw) {
                    e.target.style.backgroundColor = erase ? "transparent" : colorButton.value;
                }
            });

            col.addEventListener("mouseup", () => {
                draw = false;
            });

            row.appendChild(col);
        }
        container.appendChild(row);
    }

    console.log(`Grid created with ${rows} rows and ${cols} columns.`);
}

// إعادة تعيين الشبكة
clearGridButton.addEventListener("click", () => {
    const cells = document.querySelectorAll(".gridCol");
    cells.forEach(cell => {
        cell.style.backgroundColor = "transparent";
    });
    console.log("Grid cleared.");
});

// تفعيل وضع المسح
eraseBtn.addEventListener("click", () => {
    erase = true;
    console.log("Erase mode activated.");
});

// تفعيل وضع الرسم
paintBtn.addEventListener("click", () => {
    erase = false;
    console.log("Paint mode activated.");
});

// تحديث عرض الشبكة
gridWidth.addEventListener("input", () => {
    widthValue.textContent = gridWidth.value;
});

// تحديث ارتفاع الشبكة
gridHeight.addEventListener("input", () => {
    heightValue.textContent = gridHeight.value;
});

// إنشاء الشبكة عند النقر على الزر
gridButton.addEventListener("click", createGrid);

// إعداد افتراضي عند تحميل الصفحة
window.onload = () => {
    gridWidth.value = 0;
    gridHeight.value = 0;
    widthValue.textContent = gridWidth.value;
    heightValue.textContent = gridHeight.value;
    createGrid();
    console.log("Page loaded. Default grid created.");
};
