
1. What is the difference between getElementById, getElementsByClassName, and querySelector / querySelectorAll?

getElementByID - Select One element by its id.
etElementsByClassName - Select All Elements with a specific class name.
querySelector - Select the first matching element.
querySelectorAll - Select the all matching element.



2. How do you create and insert a new element into the DOM?

Create element : const newDiv = document.createElement('div'); newDiv.textContent = 'Hello World';

Insert methods :

parent.appendChild(newDiv); (Adds at the end) parent.insertBefore(newDiv, reference); (Adds before reference) parent.prepend(newDiv); (Adds at the beginning) parent.append(newDiv); (Adds at the end (modern))



3. What is Event Bubbling? And how does it work?

 Event bubbling is a fundamental concept in the Document Object Model (DOM) event system where an event, triggered on a child element, propagates   upward through all of its ancestor elements in the document hierarchy.



4. What is Event Delegation in JavaScript? Why is it useful?

Event Delegation is a technique where a parent handles events of child elements using bubbling. It is Useful for dynamic content.


5. What is the difference between preventDefault() and stopPropagation() methods?

event.preventDefault() stops the browser's default action for an event, while event.
stopPropagation() stops the event from moving through the DOM hierarchy.




