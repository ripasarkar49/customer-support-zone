1. What is JSX, and why is it used?
Ans: ** JSX stands for JavaScript XML.
        It lets you write HTML-like code inside JavaScript.
    ** Easy to write components instead of using raw JS functions.
     Makes UI code more readable and declarative.
    React transforms JSX into React.createElement() calls behind the scenes.
   
2. What is the difference between State and Props?
Ans: State
        Managed inside the component.
        Can be updated with setState / useState.
        Makes components interactive & dynamic.
        Local to the component unless shared.
    Props
        Short for properties.
        Passed from parent to child component.
        Read-only (cannot be modified by child).
        Used to make components reusable. 
3. What is the useState hook, and how does it work?
Ans: useState is a React hook that lets you manage state in functional components.

Example:
        const [count, setCount] = useState(0);
    count => current state value.
    setCount => function to update state.
    Whenever state updates, React re-renders the component.
4. How can you share state between components in React?
Ans:
    Lift state up => Move state to the nearest common parent, pass via props.
    Context API => Avoids prop drilling, share state globally.
    State management libraries => Redux, Zustand, Recoil, etc.
5. How is event handling done in React?
Ans:React uses camelCase event handlers and passes functions instead of strings.
    Differences from HTML:
    HTML: <button onclick="handleClick()">Click</button>
    React: <button onClick={handleClick}>Click</button>





