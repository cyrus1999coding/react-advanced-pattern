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
