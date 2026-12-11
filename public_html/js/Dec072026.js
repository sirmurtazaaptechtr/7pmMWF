const tabInput = document.getElementById('tabInput');
const goBtn = document.getElementById('goBtn');
const outBox = document.getElementById('outBox');
const tabSt = document.getElementById('tabSt');
const tabEd = document.getElementById('tabEd');


goBtn.addEventListener("click", function () {
    let tab = Number(tabInput.value);
    let st = Number(tabSt.value);
    let ed = Number(tabEd.value);

    if(st > ed) {
        let temp = st;
        st = ed;
        ed = temp;
    }

    outBox.style.width = '300px';
    outBox.style.border = '2px solid red';
    outBox.style.marginTop = '16px';
    outBox.style.padding = '16px';
    outBox.style.backgroundColor = 'black';
    outBox.style.color = 'wheat';


    outBox.innerHTML = `<h2>Displaying table of ${tab}</h2>`;

    for(let num = st; num <= ed; num++) {
        outBox.innerHTML += `<p>${tab} X ${num} = ${tab * num}</p>`;
    }
});