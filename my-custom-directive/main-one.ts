// src/highlight-logic.ts

/**
 * Applies a hover highlight effect to a given HTML element.
 * Mimics an Angular directive's behavior using pure DOM manipulation.
 *
 * @param element The HTML element to apply the effect to.
 */
function applyHighlightOnHover(element: HTMLElement): void {
  // Read custom attributes (analogous to Angular's @Input())
  const hoverColor = element.dataset.hoverColor || 'yellow'; // default to yellow if not specified
  const defaultColor = element.dataset.defaultColor || element.style.backgroundColor || 'transparent';

  // Store the original background color (analogous to constructor logic)
  const originalBackgroundColor = element.style.backgroundColor;

  // Set initial background if a data-default-color was provided
  if (element.dataset.defaultColor) {
    element.style.backgroundColor = defaultColor;
  }

  // Attach event listeners (analogous to Angular's @HostListener())
  element.addEventListener('mouseenter', () => {
    element.style.backgroundColor = hoverColor;
  });

  element.addEventListener('mouseleave', () => {
    // Revert to original background if it was explicitly set before,
    // otherwise revert to the provided default-color or transparent
    element.style.backgroundColor = element.dataset.defaultColor ? defaultColor : originalBackgroundColor;
  });
}

// --- Main Application Logic (analogous to Angular's Module/Bootstrapping) ---

// Find all elements that have our custom attribute (analogous to selector matching)
// document.querySelectorAll returns a NodeListOf<Element>, which can be iterated.
const elementsToHighlight = document.querySelectorAll('[data-highlight-on-hover]');

// Iterate over each found element and apply our custom behavior
elementsToHighlight.forEach(element => {
  // Ensure it's an HTMLElement before passing (querySelectorAll can return other Node types)
  if (element instanceof HTMLElement) {
    applyHighlightOnHover(element);
  }
});

console.log('HighlightOnHover "directive" initialized for elements with data-highlight-on-hover.');







// --- Data Sources for the ngFor-like Directive ---
// This object holds the lists that our custom 'data-for' directive will iterate over.
// In a real application, this data would likely come from an API or a more structured state management.
const DATA_SOURCES: { [key: string]: any[] } = {
  numbers: [1, 5, 12, 8, 20, 105, 99, 7],
  fruits: ['Apple', 'Banana', 'Cherry', 'Date', 'Avocado', 'Apricot'],
  words: ['hello', 'world', 'typescript', 'javascript', 'short', 'longword', 'dom'],
  mixed: [10, 'test', 20, 'another', true, { id: 1, name: 'object' }, 30],
  emptyList: []
};

/**
 * Applies a custom "ngFor"-like directive behavior to an HTML element.
 * It iterates over a specified list and renders the element's inner HTML as a template
 * for each item that passes an optional filter expression.
 *
 * Syntax: <div data-for="listName, filterExpression">...</div>
 * Example: <div data-for="numbers, item > 10">...</div>
 *
 * @param element The HTML element to apply the directive to.
 */
function applyNgForLikeDirective(element: HTMLElement): void {
  console.log('Applying ngFor-like directive to element:', element);

  // Get the value of the custom 'data-for' attribute.
  const ngForValue = element.dataset.for;

  // If the attribute is missing or empty, log a warning and exit.
  if (!ngForValue) {
    // console.warn("data-for attribute is empty on element:", element);
    return;
  }
  console.log('data-for value:', ngForValue);

  // Split the attribute value into list name and filter expression.
  // Expects format "listName" or "listName, filterExpression".
  const parts = ngForValue.split(',');
  if (parts.length < 1 || parts.length > 2) {
    // Display an error message if the format is incorrect.
    element.innerHTML = `<div class="error-message">Error: Invalid data-for format. Expected "listName" or "listName, filterExpression".</div>`;
    console.error('Invalid data-for format:', ngForValue);
    return;
  }

  const listName = parts[0].trim(); // Extract and trim the list name.
  let filterExpression = parts[1] ? parts[1].trim() : ''; // Extract and trim the filter expression (if present).
  console.log('List Name:', listName, 'Filter Expression:', filterExpression || 'None');


  // Retrieve the actual list from our global DATA_SOURCES.
  const list = DATA_SOURCES[listName];

  // If the specified list name does not exist in DATA_SOURCES, display an error.
  if (!list) {
    element.innerHTML = `<div class="error-message">Error: List "${listName}" not found in DATA_SOURCES.</div>`;
    console.error(`List "${listName}" not found.`);
    return;
  }
  console.log('Found list:', list);

  // Store the original inner HTML content of the element. This will serve as our template.
  const originalTemplateHtml = element.innerHTML;
  element.innerHTML = ''; // Clear the element's content before rendering new items.
  console.log('Original template HTML:', originalTemplateHtml);

  let filterFn: Function | null = null; // Initialize filter function.

  // If a filter expression is provided, prepare the filter function.
  if (filterExpression) {
    // Replace 'len(item)' with 'item.length' to make it valid JavaScript.
    // This allows users to write 'len(item)' for string/array length.
    filterExpression = filterExpression.replace(/len\(([^)]+)\)/g, '$1.length');
    console.log('Processed filter expression:', filterExpression);

    try {
      // Create a new Function dynamically. This is a way to evaluate arbitrary
      // JavaScript code.
      // WARNING: Using `new Function()` or `eval()` with untrusted input can be a security risk.
      // In a real application, you would typically use a safer expression parser or
      // a more controlled templating engine. For this example, it demonstrates the concept.
      filterFn = new Function('item', `return ${filterExpression};`);
      console.log('Filter function created successfully.');
    } catch (e: any) {
      // If the filter expression is syntactically invalid, display an error.
      element.innerHTML = `<div class="error-message">Error: Invalid filter expression "${filterExpression}". Details: ${e.message}</div>`;
      console.error(`Error creating filter function for "${filterExpression}":`, e);
      return;
    }
  }

  // If the list is empty, or no items are expected to match, display an info message.
  if (list.length === 0) {
    element.innerHTML = `<div class="info-message">(List "${listName}" is empty.)</div>`;
    console.log(`List "${listName}" is empty.`);
    return;
  }

  let itemsRendered = 0; // Counter for items that pass the filter and are rendered.

  // Iterate over each item in the list.
  list.forEach(item => {
    let shouldRender = true; // Assume item should be rendered by default.
    console.log('Processing item:', item);

    // If a filter function exists, evaluate it for the current item.
    if (filterFn) {
      try {
        shouldRender = filterFn(item); // Execute the filter function.
        console.log(`Filter result for item '${item}':`, shouldRender);
      } catch (e: any) {
        // If the filter function encounters a runtime error (e.g., calling a non-existent method),
        // log the error and prevent rendering this item.
        console.error(`Error evaluating filter for item '${item}': ${e.message}`);
        shouldRender = false;
      }
    }

    // If the item passes the filter (or no filter was specified).
    if (shouldRender) {
      // Create a temporary div to hold and process the template HTML.
      // This allows us to manipulate the DOM structure safely before appending.
      const tempDiv = document.createElement('div');
      tempDiv.innerHTML = originalTemplateHtml;
      console.log('Template for item before replacement:', tempDiv.innerHTML);


      // Use a TreeWalker to find and replace text nodes containing '{{ item }}'.
      // This is more robust than a simple string replace on innerHTML, as it
      // won't accidentally replace text within attribute values or script tags.
      const walker = document.createTreeWalker(
        tempDiv,
        NodeFilter.SHOW_TEXT, // Only traverse text nodes
        null // No custom filter function for the walker itself
      );

      let node;
      let replacedCount = 0;
      // Iterate through all text nodes within the template.
      while ((node = walker.nextNode())) {
        // Check if the text node's value contains our placeholder.
        if (node.nodeValue && node.nodeValue.includes('{{ item }}')) {
          // Replace all occurrences of '{{ item }}' with the string representation of the current item.
          node.nodeValue = node.nodeValue.replace(/\{\{\s*item\s*\}\}/g, String(item));
          replacedCount++;
        }
      }
      console.log(`Replaced ${replacedCount} '{{ item }}' placeholders for item '${item}'.`);
      console.log('Template for item after replacement:', tempDiv.innerHTML);


      // Append the processed content (children of tempDiv) to the actual element.
      // We use appendChild in a loop to move the actual DOM nodes.
      while (tempDiv.firstChild) {
        element.appendChild(tempDiv.firstChild);
      }
      itemsRendered++; // Increment the counter for rendered items.
    }
  });

  // If no items were rendered but the list was not empty, inform the user that
  // no items matched the filter.
  if (itemsRendered === 0 && list.length > 0) {
    element.innerHTML = `<div class="info-message">(No items from "${listName}" matched the filter "${filterExpression}")</div>`;
    console.log(`No items from "${listName}" matched the filter "${filterExpression}".`);
  }
  console.log('Finished applying ngFor-like directive to element.');
}

// --- Main Application Logic (analogous to Angular's Module/Bootstrapping) ---

// Find all elements that have our custom 'data-for' attribute.
const elementsForLoop = document.querySelectorAll('[data-for]');

// Iterate over each found element and apply our custom ngFor-like behavior.
elementsForLoop.forEach(element => {
  // Ensure it's an HTMLElement before passing it to the function.
  if (element instanceof HTMLElement) {
    applyNgForLikeDirective(element);
  }
});











// /**
//  * Applies a hover highlight effect to a given HTML element.
//  * Mimics an Angular directive's behavior using pure DOM manipulation.
//  *
//  * @param element The HTML element to apply the effect to.
//  */
// function applyHighlightOnHover(element: HTMLElement): void {
//   const hoverColor = element.dataset.hoverColor || 'yellow';
//   const defaultColor = element.dataset.defaultColor || element.style.backgroundColor || 'transparent';
//   const originalBackgroundColor = element.style.backgroundColor;

//   if (element.dataset.defaultColor) {
//     element.style.backgroundColor = defaultColor;
//   }

//   element.addEventListener('mouseenter', () => {
//     element.style.backgroundColor = hoverColor;
//   });

//   element.addEventListener('mouseleave', () => {
//     element.style.backgroundColor = element.dataset.defaultColor ? defaultColor : originalBackgroundColor;
//   });
// }

// // --- Main Application Logic ---
// const elementsToHighlight = document.querySelectorAll('[data-highlight-on-hover]');
// elementsToHighlight.forEach(element => {
//   if (element instanceof HTMLElement) {
//     applyHighlightOnHover(element);
//   }
// });




// // --- Data Sources for the ngFor-like Directive ---
// const DATA_SOURCES: { [key: string]: any[] } = {
//   numbers: [1, 5, 12, 8, 20, 105, 99, 7],
//   fruits: ['Apple', 'Banana', 'Cherry', 'Date', 'Avocado', 'Apricot'],
//   words: ['hello', 'world', 'typescript', 'javascript', 'short', 'longword', 'dom'],
//   mixed: [10, 'test', 20, 'another', true, { id: 1, name: 'object' }, 30],
//   emptyList: []
// };

// /**
//  * Applies a custom "ngFor"-like directive behavior to an HTML element.
//  * It iterates over a specified list and renders the element's inner HTML as a template
//  * for each item that passes an optional filter expression.
//  *
//  * Syntax: <div data-for="listName, filterExpression">...</div>
//  * The local item name (e.g., $item, $data) is inferred from the template, and *must* start with a '$'.
//  * In the filter expression, the '$' is optional (e.g., 'item > 10' or '$item > 10' are both valid).
//  *
//  * @param element The HTML element to apply the directive to.
//  */
// function applyNgForLikeDirective(element: HTMLElement): void {
//   console.log('Applying ngFor-like directive to element:', element);
//   const ngForValue = element.dataset.for;

//   if (!ngForValue) {
//     console.warn("data-for attribute is empty on element:", element);
//     return;
//   }
//   console.log('data-for value:', ngForValue);

//   // Expected format: "listName, filterExpression" OR "listName"
//   const parts = ngForValue.split(',');
//   if (parts.length === 0 || parts.length > 2) {
//     element.innerHTML = `<div class="error-message">Error: Invalid data-for format. Expected "listName" or "listName, filterExpression".</div>`;
//     console.error('Invalid data-for format:', ngForValue);
//     return;
//   }

//   const listName = parts[0].trim();
//   let filterExpression = parts[1] ? parts[1].trim() : '';

//   const list = DATA_SOURCES[listName];
//   if (!list) {
//     element.innerHTML = `<div class="error-message">Error: List "${listName}" not found in DATA_SOURCES.</div>`;
//     console.error(`List "${listName}" not found.`);
//     return;
//   }
//   console.log('Found list:', list);

//   const originalTemplateHtml = element.innerHTML;
//   element.innerHTML = ''; // Clear content before processing
//   console.log('Original template HTML:', originalTemplateHtml);

//   let localItemName: string | null = null; // e.g., '$num'
//   let bareLocalItemName: string | null = null; // e.g., 'num'

//   // --- 1. Infer localItemName strictly from the template HTML ---
//   // Regex to find a placeholder with a word starting with '$' (e.g., {{ $item }}, {{ $data }})
//   const templateVarRegex = /\{\{\s*(\$[a-zA-Z_][a-zA-Z0-9_]*)\s*\}\}/;
//   const templateVarMatch = originalTemplateHtml.match(templateVarRegex);

//   if (templateVarMatch) {
//     localItemName = templateVarMatch[1];
//     bareLocalItemName = localItemName.substring(1); // Remove the '$'
//     console.log('Inferred local item name from template:', localItemName, '(bare:', bareLocalItemName, ')');
//   } else {
//     // If no '$variable' placeholder is found, check if '{{ item }}' (without '$') is used.
//     if (originalTemplateHtml.includes('{{ item }}')) {
//       element.innerHTML = `<div class="error-message">Error: Invalid template placeholder. Must use a variable starting with '$', e.g., '{{ $item }}'. Found '{{ item }}'.</div>`;
//       console.error(`Template error: Must use '{{ $item }}'. Found '{{ item }}'.`);
//       return;
//     }
//     // If no '$variable' placeholder and no '{{ item }}', then it means no variable was specified, which is also an error.
//     element.innerHTML = `<div class="error-message">Error: Could not infer local item variable (e.g., $item) from template. Please ensure your template uses a placeholder like '{{ $item }}'.</div>`;
//     console.error('Failed to infer local item name from template.');
//     return;
//   }

//   let filterFn: Function | null = null;
//   if (filterExpression) {
//     let processedFilterExpression = filterExpression;

//     // Replace 'len(bareLocalItemName)' or 'len(localItemName)' with '.length'
//     // This regex looks for 'len(' followed by either the bare name or the $ name
//     const lenRegex = new RegExp(`len\\((${localItemName}|${bareLocalItemName})\\)`, 'g');
//     processedFilterExpression = processedFilterExpression.replace(lenRegex, '$1.length');
//     console.log('After len() replacement:', processedFilterExpression);

//     // If the filter expression uses the bare name, replace it with the $ name
//     // This ensures the function always operates on the $variable
//     const bareNameRegex = new RegExp(`\\b${bareLocalItemName}\\b`, 'g'); // \b for whole word match
//     processedFilterExpression = processedFilterExpression.replace(bareNameRegex, localItemName);
//     console.log('After bare name replacement:', processedFilterExpression);

//     try {
//       // Pass the localItemName (e.g., '$num') as the argument name to the new Function
//       filterFn = new Function(localItemName, `return ${processedFilterExpression};`);
//       console.log('Filter function created successfully.');
//     } catch (e: any) {
//       element.innerHTML = `<div class="error-message">Error: Invalid filter expression "${filterExpression}". Details: ${e.message}</div>`;
//       console.error(`Error creating filter function for "${filterExpression}":`, e);
//       return;
//     }
//   }

//   if (list.length === 0) {
//     element.innerHTML = `<div class="info-message">(List "${listName}" is empty.)</div>`;
//     console.log(`List "${listName}" is empty.`);
//     return;
//   }

//   let itemsRendered = 0;
//   // Use the inferred localItemName in the regex for placeholder replacement
//   const placeholderRegex = new RegExp(`\\{\\{\\s*${localItemName}\\s*\\}\\}`, 'g');

//   list.forEach(item => {
//     let shouldRender = true;
//     console.log('Processing item:', item);

//     if (filterFn) {
//       try {
//         // Pass the current item as the value for the inferred localItemName argument
//         shouldRender = filterFn(item);
//         console.log(`Filter result for item '${item}':`, shouldRender);
//       } catch (e: any) {
//         console.error(`Error evaluating filter for item '${item}': ${e.message}`);
//         shouldRender = false;
//       }
//     }

//     if (shouldRender) {
//       const tempDiv = document.createElement('div');
//       tempDiv.innerHTML = originalTemplateHtml;
//       console.log('Template for item before replacement:', tempDiv.innerHTML);

//       const walker = document.createTreeWalker(
//         tempDiv,
//         NodeFilter.SHOW_TEXT,
//         null
//       );

//       let node;
//       let replacedCount = 0;
//       while ((node = walker.nextNode())) {
//         // Check if the text node contains the specific inferred placeholder
//         if (node.nodeValue && node.nodeValue.includes(`{{ ${localItemName} }}`)) {
//           node.nodeValue = node.nodeValue.replace(placeholderRegex, String(item));
//           replacedCount++;
//         }
//       }
//       console.log(`Replaced ${replacedCount} '{{ ${localItemName} }}' placeholders for item '${item}'.`);
//       console.log('Template for item after replacement:', tempDiv.innerHTML);

//       while (tempDiv.firstChild) {
//        element.appendChild(tempDiv); // Append the entire tempDiv content
//       // element.appendChild(tempDiv.firstChild);

//       }
//       itemsRendered++;
//     }
//   });

//   if (itemsRendered === 0 && list.length > 0) {
//     element.innerHTML = `<div class="info-message">(No items from "${listName}" matched the filter "${filterExpression}")</div>`;
//     console.log(`No items from "${listName}" matched the filter "${filterExpression}".`);
//   }
//   console.log('Finished applying ngFor-like directive to element.');
// }

// // --- Main Application Logic ---
// const elementsForLoop = document.querySelectorAll('[data-for]');
// elementsForLoop.forEach(element => {
//   if (element instanceof HTMLElement) {
//     applyNgForLikeDirective(element);
//   }
// });

// console.log('Custom "directives" initialized.');























console.log('FIX PATCH');
// const originalTemplateHtml = element.innerHTML;
// element.innerHTML = ''; // Clear content before processing
// console.log('Original template HTML:', originalTemplateHtml);

// let localItemName: string | null = null; // e.g., '$num'
// let bareLocalItemName: string | null = null; // e.g., 'num'

// // --- 1. Infer localItemName strictly from the template HTML ---
// // Regex to find a placeholder with a word starting with '$' (e.g., {{ $item }}, {{ $data }})
// const templateVarRegex = /\{\{\s*(\$[a-zA-Z_][a-zA-Z0-9_]*)\s*\}\}/;
// const templateVarMatch = originalTemplateHtml.match(templateVarRegex);

// if (templateVarMatch) {
//   localItemName = templateVarMatch[1];
//   bareLocalItemName = localItemName.substring(1); // Remove the '$'
//   console.log('Inferred local item name from template:', localItemName, '(bare:', bareLocalItemName, ')');
// } else {
//   // If no '$variable' placeholder is found, check if '{{ item }}' (without '$') is used.
//   if (originalTemplateHtml.includes(`{{ item }}`)) {
//     console.log(`Template must prepend $ on placeholder / variable name`);
//     return;
//   }
//   console.log('No placeholder / variable');
//   return;
// }

// let filterFn: Function | null = null;
// if (filterExpression) {
//   let processedFilterExpression = filterExpression;
//   // If the filter expression uses the bare name, replace it with the $ name
//   // This ensures the function always operates on the $variable
//   const bareNameRegex = new RegExp(`\\b${bareLocalItemName}\\b`, 'g'); // \b for whole word match
//   // processedFilterExpression = processedFilterExpression.replace(bareNameRegex, localItemName);
//   // console.log('After bare name replacement:', processedFilterExpression);

//   const filterFormat = processedFilterExpression.match(bareNameRegex);
//   if (!filterFormat) {
//     console.log('Wrong filter Format!');
//   }

//   try {
//     // Pass the localItemName (e.g., '$num') as the argument name to the new Function
//     filterFn = new Function(localItemName, `return ${processedFilterExpression};`);
//     console.log('Filter function created successfully.');
//   } catch (e: any) {
//     element.innerHTML = `<div class="error-message">Error: Invalid filter expression "${filterExpression}". Details: ${e.message}</div>`;
//     console.error(`Error creating filter function for "${filterExpression}":`, e);
//     return;
//   }
// }

// if (list.length === 0) {
//   element.innerHTML = `<div class="info-message">(List "${listName}" is empty.)</div>`;
//   console.log(`List "${listName}" is empty.`);
//   return;
// }

// let itemsRendered = 0;
// // Use the inferred localItemName in the regex for placeholder replacement
// const placeholderRegex = new RegExp(`\\{\\{\\s*${localItemName}\\s*\\}\\}`, 'g');

// list.forEach(item => {
//   let shouldRender = true;
//   console.log('Processing item:', item);

//   if (filterFn) {
//     try {
//       // Pass the current item as the value for the inferred localItemName argument
//       shouldRender = filterFn(item);
//       // shouldRender = (filterFn(item) == 1) ? true : false;
//       console.log(`Filter result for item '${item}':`, shouldRender);
//     } catch (e: any) {
//       console.error(`Error evaluating filter for item '${item}': ${e.message}`);
//       shouldRender = false;
//     }
//   }

//   if (shouldRender) {
//     const tempDiv = document.createElement('div');
//     tempDiv.innerHTML = originalTemplateHtml;
//     console.log('Template for item before replacement:', tempDiv.innerHTML);

//     const walker = document.createTreeWalker(
//       tempDiv,
//       NodeFilter.SHOW_TEXT,
//       null
//     );

//     let node;
//     let replacedCount = 0;
//     while ((node = walker.nextNode())) {
//       // Check if the text node contains the specific inferred placeholder
//       // IMPORTANT: The .replace() method returns a *new* string. You MUST reassign it to node.nodeValue.
//       if (node.nodeValue && node.nodeValue.includes(`{{ ${localItemName} }}`)) {
//         node.nodeValue = node.nodeValue.replace(placeholderRegex, String(item));
//         replacedCount++;
//       }
//     }
//     console.log(`Replaced ${replacedCount} '{{ ${localItemName} }}' placeholders for item '${item}'.`);
//     console.log('Template for item after replacement:', tempDiv.innerHTML);

//     // --- FIX IS HERE ---
//     // Append the children of tempDiv to the element, one by one.
//     // appendChild moves the node, so tempDiv.firstChild will eventually become null.
//     while (tempDiv.firstChild) {
//       element.appendChild(tempDiv.firstChild);
//     }
//     // --- END FIX ---

//     itemsRendered++;
//   }
// });

// if (itemsRendered === 0 && list.length > 0) {
//   element.innerHTML = `<div class="info-message">(No items from "${listName}" matched the filter "${filterExpression}")</div>`;
//   console.log(`No items from "${listName}" matched the filter "${filterExpression}".`);
// }
// console.log('Finished applying ngFor-like directive to element.');