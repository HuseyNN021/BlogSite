let hiddenTexts = document.querySelectorAll('.hidden');
let btns = document.querySelectorAll('.button');

btns.forEach((btn, index) => {
    btn.addEventListener('click', () => {
        let hiddenText = hiddenTexts[index]; // Eyni index-li gizli elementi tap

        if (hiddenText.style.display === 'none' || hiddenText.style.display === '') {
            hiddenText.style.display = 'block';
            btn.innerText = 'Daha az';
        } else {
            hiddenText.style.display = 'none';
            btn.innerText = 'Daha çox';
        }
    });
});



