let expression = '';
let lastAnswer = '';
const exprDisplay = document.getElementById('expression');
const resultDisplay = document.getElementById('result');
const buttons = document.querySelectorAll('.button');

buttons.forEach(btn => {
    btn.addEventListener('click',() => {
        const val = btn.textContent;
        if (val === 'clear') {
            expression = ' ';
            resultDisplay.textContent = '';
        } else if (val === 'del') {
            expression = expression.slice(0,-1);
        } else if (val === 'ENTER'){
            try {
                const cleanExpr = expression.replace(/√(\d+(\.\d+)?)/g, 'Math.sqrt($1)');
                let result = eval(cleanExpr);
                resultDisplay.textContent = result;
                lastAnswer = result;
            }
            catch {
                resultDisplay.textContent = 'Error';
            }
        } else if (val === 'ans') {
            expression += lastAnswer;
        } else if (val === '±') {
            if(expression) {
                expression = `-(${expression})`;
            }
        } else {
            expression += val;
        }
        exprDisplay.textContent = expression;
    })
})

document.addEventListener('keydown', (e) => {
    const key = e.key;

    // Allow digits, operators, parentheses, decimal
    if (/[\d\+\-\*\/\%\.\(\)]/.test(key)) {
        expression += key;
    } 
    else if (key === 'Enter') {
        try {
            const cleanExpr = expression.replace(/√(\d+(\.\d+)?)/g, 'Math.sqrt($1)');
            let result = eval(cleanExpr);
            resultDisplay.textContent = result;
            lastAnswer = result;
        } catch {
            resultDisplay.textContent = 'Error';
        }
    } 
    else if (key === 'Backspace') {
        expression = expression.slice(0, -1);
    } 
    else if (key === 'a') { // for 'ans'
        expression += lastAnswer;
    } 
    else if (key.toLowerCase() === 'c') { // for 'clear'
        expression = '';
        resultDisplay.textContent = '';
    } 
    else if (key === 'r') { // for sqrt
        expression += '√';
    }

    exprDisplay.textContent = expression;
});
