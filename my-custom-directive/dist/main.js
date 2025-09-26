"use strict";
// --- Data Sources for the ngFor-like Directive ---
const DATA_SOURCES = {
    numbers: [1, 2, 3, 4, 5, 6, 7, 8, 9, 0],
};
function applyNgForLikeDirective(element) {
    console.log('Applying ngFor-like directive to element:', element);
    const ngForValue = element.dataset.for;
    if (!ngForValue) {
        console.log("No irective", element);
        return;
    }
    console.log('data-for value:', ngForValue);
    const parts = ngForValue.split(',');
    if (parts.length === 0 || parts.length > 2) {
        console.error('Invalid data-for format');
        return;
    }
    const listName = parts[0].trim();
    let filterExpression = parts[1] ? parts[1].trim() : '';
    const list = DATA_SOURCES[listName];
    if (!list) {
        console.error(`${listName} not defined.`);
        return;
    }
    const innerTemplateHtml = element.innerHTML;
    const parent = element.parentElement;
    console.log('Filter Expression: ', filterExpression);
    console.log('Found list:', list);
    function evaluateExpression(expression, context) {
        return Function(...Object.keys(context), `return (${expression});`)(...Object.values(context));
    }
    list.forEach((item) => {
        console.log(filterExpression);
        const context = { $item: item };
        const isTrue = filterExpression
            ? evaluateExpression(filterExpression, context)
            : true;
        if (isTrue) {
            const clone = element.cloneNode(true);
            clone.removeAttribute('data-for');
            const regex = /{{(.*?)}}/g;
            const matches = Array.from(innerTemplateHtml.matchAll(regex));
            matches.forEach(m => {
                console.log(m);
                for (const childNode of clone.children) {
                    childNode.innerHTML = childNode.innerHTML.replace(m[0], String(evaluateExpression(m[1], context)));
                }
            });
            parent?.appendChild(clone);
        }
    });
    parent?.removeChild(element);
}
// --- Main Application Logic ---
const elementsForLoop = document.querySelectorAll('[data-for]');
elementsForLoop.forEach(element => {
    if (element instanceof HTMLElement) {
        applyNgForLikeDirective(element);
    }
});
console.log('Custom "directives" initialized.');
