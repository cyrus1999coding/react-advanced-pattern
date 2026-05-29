# The Compound Component Pattern

The idea of `Compound Component Pattern` is :

- We can create a `set of related components` tha together `achieve a common and useful task` .

- 👀 Impelementing a counter, or modal window, pagination, table & ...

- `Highly flexible` and `re-usable components` with `very experesive API` and all that without `basically using no prop`

1. We create a `Parent Component`
2. Create a few `Child Components` that belong to `Parent Component` and really make sense when used  
   together with the `Parent Component` goood example of this is `html select` & `option elements` .

```jsx
<Counter>
  <Counter.label>My super flexible counter</Counter.label>
  <Counter.Increase icon="+" />
  <Counter.Increase icon="-" />
  <Counter.count />
</Counter>
```

- we can very easily configure this simply by moving around components .

```jsx
<Counter>
  <Counter.label>My super flexible counter</Counter.label>
  <Counter.Increase icon="+" />
  <Counter.count />
  <Counter.Increase icon="-" />
</Counter>
```

🟥 The alternative of doing this would be `create tons of props` to configure the component as we wanted (🔑`prop explosion`)  
like we here :

```jsx
<Counter
  iconIncrease="+"
  iconDecrease="-"
  label="My NOT so flexible counter"
  hideLabel={false}
  hideIncrease={false}
  hideDecrease={false}
/>
```

1. the `<Counter>` Component probably should keep state of what the count is .

```jsx
function Counter() {
  const [count, setCount] = useState(0);

  const increase = () => setCount((c) => c + 1);
  const decrease = () => setCount((c) => c - 1);

  return <span>Counter</span>;
}
```

how can we now implement something like this ❔ 👇

```jsx
<Counter>
  <Counter.label>My super flexible counter</Counter.label>
  <Counter.Increase icon="+" />
  <Counter.count />
  <Counter.Increase icon="-" />
</Counter>
```

- How this `<Counter.count />` know what the `current state` is in this `<Counter>` Component ❔ because `we're not passing any prop in there` ...

- Or how this `<Counter.Increase icon="+" />` know `how to increase the state` ❔

💡 We can use `context API`, we're going to use `context API` to implement `Compound Component Pattern`

1. Fisrt step : Create the `context`

`Counter.jsx` :

```jsx
import { createContext, useState } from "react";

const CounterContext = createContext();

function Counter() {
  const [count, setCount] = useState(0);

  const increase = () => setCount((c) => c + 1);
  const decrease = () => setCount((c) => c - 1);

  return <span>Counter</span>;
}
export default Counter;
```

2. Sec step : Create the `Parent Component` .

3. Third step : create the `Child Components` that will help implementing the common task  
   of this overall `Compound Component` .

4. Forth step ( Optional ) : Adding `Child Components` as `peroperties` to the `Parent Compoennt` ( Optional: then we can only export the `Parent Component`(`Counter`) and the rest will just work )

```jsx
import { createContext, useState } from "react";

const CounterContext = createContext();

function Counter({ children }) {
  const [count, setCount] = useState(0);

  const increase = () => setCount((c) => c + 1);
  const decrease = () => setCount((c) => c - 1);

  return (
    <CounterContext.Provider value={{ count, increase, decrease }}>
      <span>{children}</span>
    </CounterContext.Provider>
  );
}
export default Counter;
```

- Basically this 4 components 👇

```jsx
<Counter>
  <Counter.label>My super flexible counter</Counter.label>
  <Counter.Increase icon="+" />
  <Counter.Increase icon="-" />
  <Counter.count />
</Counter>
```

will then become `children` and then access to this `value={{ count, increase, decrease }}`

So now let's create those components .

```jsx
import { createContext, useContext, useState } from "react";

const CounterContext = createContext();

function Counter({ children }) {
  const [count, setCount] = useState(0);

  const increase = () => setCount((c) => c + 1);
  const decrease = () => setCount((c) => c - 1);

  return (
    <CounterContext.Provider value={{ count, increase, decrease }}>
      <span>{children}</span>
    </CounterContext.Provider>
  );
}

// 3. Create child component to help implementing the common task

function Count() {
  const { count } = useContext(CounterContext);
  return <span>{count}</span>;
}
function Label({ children }) {
  return <span>{children}</span>;
}
function Increase({ icon }) {
  const { increase } = useContext(CounterContext);
  return <button onClick={increase}>{icon}</button>;
}
function Decrease({ icon }) {
  const { decrease } = useContext(CounterContext);
  return <button onClick={decrease}>{icon}</button>;
}

// 4. Add child components as peroperties to parent component . ( Possibe because components in the end are JavaScript functions )
Counter.Count = Count;
Counter.Label = Label;
Counter.Increase = Increase;
Counter.Decrease = Decrease;

export default Counter;
```

✅ This is how we implement the `Counter` as a `Compound Component` .

And then we can use that as we want 👇

```jsx
import Counter from "./Counter";
import AccessAlarmIcon from "@mui/icons-material/AccessAlarm";

function Cpp() {
  return (
    <div>
      <h1>Compound Component Pattern</h1>
      {/* <Counter
        iconIncrease="+"
        iconDecrease="-"
        label="My NOT so flexible counter"
        hideLabel={false}
        hideIncrease={false}
        hideDecrease={false}
      /> */}

      <Counter>
        <Counter.Label>My Counter</Counter.Label>
        <Counter.Decrease icon="-" />
        <Counter.Increase icon="+" />
        <Counter.Count />
      </Counter>
      <div>
        <Counter>
          <Counter.Label>My Counter</Counter.Label>
          <Counter.Decrease icon="🚀" />
          <Counter.Increase icon={<AccessAlarmIcon />} />
          <Counter.Count />
        </Counter>
      </div>
      <div>
        <Counter>
          <Counter.Label>My Counter</Counter.Label>
          <Counter.Decrease icon="🚀" />
          <div>
            <Counter.Count />
          </div>
          <Counter.Increase icon={<AccessAlarmIcon />} />
        </Counter>
      </div>
    </div>
  );
}

export default Cpp;
```

🚀 And also `state` is encapsulated now insidet this `<Counter>` Compoennt .  
 `And compeletely invisible to the outside` .
