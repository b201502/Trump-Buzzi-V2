let scoresGlobal = [];

function gerar() {
    const input = document.getElementById('postsInput').value;
    const lista = input.split(';').map(p => p.trim()).filter(p => p.length > 0);
    const ul = document.getElementById('result');
    ul.innerHTML = '';
    scoresGlobal = [];

    const scores = lista.map(post => {
        return { post, score: post.length + Math.floor(Math.random() * 150) };
    });

    scores.sort((a, b) => b.score - a.score);
    scoresGlobal = scores;

    scores.forEach((item, index) => {
        const li = document.createElement('li');
        let emoji = '';
        if(index === 0) emoji = ' 🥇';
        else if(index === 1) emoji = ' 🥈';
        else if(index === 2) emoji = ' 🥉';
        li.textContent = `${index + 1}. ${item.post}${emoji}`;
        const span = document.createElement('span');
        span.textContent = 0;
        li.appendChild(span);
        ul.appendChild(li);

        let count = 0;
        const target = item.score;
        const interval = setInterval(() => {
            if(count < target){
                count += Math.ceil(Math.random() * 8);
                if(count > target) count = target;
                span.textContent = count;
            } else {
                clearInterval(interval);
                if(index < 3) {
                    playConfetti(li);
                    document.getElementById('winSound').play();
                }
            }
        }, 25);

        setTimeout(() => li.classList.add('show'), index * 100);
    });

    salvarCSV(scoresGlobal);
}

function playConfetti(li){
    for(let i=0;i<50;i++){
        const confetti = document.createElement('div');
        confetti.classList.add('confetti');
        confetti.style.left = Math.random() * li.offsetWidth + 'px';
        confetti.style.background = ['#ff4081','#e91e63','#ffeb3b','#cddc39','#ff9800','#00e5ff'][Math.floor(Math.random()*6)];
        li.appendChild(confetti);
        setTimeout(()=>li.removeChild(confetti),2000);
    }
}

function salvarCSV(scores){
    if(scores.length === 0) return;
    let csv = "Post,Score
";
    scores.forEach(item => {
        csv += `"${item.post}",${item.score}
`;
    });
    const blob = new Blob([csv], {type: 'text/csv;charset=utf-8;'});
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "trump_buzzi_ultra.csv";
    link.click();
}