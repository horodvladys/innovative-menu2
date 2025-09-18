const LI = document.querySelectorAll('li');
const IMG = document.querySelectorAll('img');
const LI_B = document.querySelectorAll('button[data-product]');
let flag = true;

function revolve() {
    LI.forEach(li => li.style.animationName = flag ? "rev1" : "rev2");
    flag = !flag;
}

function show(button) {
    IMG.forEach(img => img.style.visibility = "hidden");
    LI_B.forEach(b => b.style.fontWeight = "normal");
    button.style.fontWeight = "bold";
    document.querySelector(`img[data-product="${button.dataset.product}"]`).style.visibility = "visible";
}

document.querySelector("button[data-product='Volcanic']").click();

/* Make unseen menu items inaccessible */
const OBSERVER = new IntersectionObserver(
    entries => entries.forEach(en => en.target.style.visibility = !en.isIntersecting ? "hidden" : "visible"),
    { root: document.querySelector("main"), threshold: .5 }
);
LI.forEach(li => OBSERVER.observe(li));