type Context = {
  [key: string]: any;
};

function evaluateExpression(expression: string, context: Context): any {
  return Function(...Object.keys(context), `return (${expression});`)(...Object.values(context));
}

function processForDirectives(context: Context) {
  const elements = document.querySelectorAll('[data-for]');

  elements.forEach((templateEl) => {
    const forValue = templateEl.getAttribute('data-for');
    if (!forValue) return;

    const [arrayExpr, conditionExpr] = forValue.split(',').map(s => s.trim());
    const parent = templateEl.parentElement;
    if (!parent) return;

    const dataArray = evaluateExpression(arrayExpr, context);

    // Clone and insert items
    dataArray.forEach((item: any) => {
      const itemContext = { ...context, $item: item };
      console.log('check: ', itemContext);
      console.log('okay: ', conditionExpr);

      const condition = conditionExpr
        ? evaluateExpression(conditionExpr, itemContext)
        : true;

      if (condition) {
        const clone = templateEl.cloneNode(true) as HTMLElement;
        clone.removeAttribute('data-for');
        clone.innerHTML = clone.innerHTML.replace(/\{\{\s*\$item\s*\}\}/g, item);
        parent.appendChild(clone);
      }
    });

    // Remove original template
    parent.removeChild(templateEl);
  });
}

// Example context (e.g. fetched or static)
const context = {
  numbers: [1, 2, 3, 4, 5, 6]
};

document.addEventListener('DOMContentLoaded', () => {
  processForDirectives(context);
});
