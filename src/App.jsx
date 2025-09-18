import './App.css';

function Main() {
  return (
    <div className="green-box">
      <BlueTop />
      <MidRow />
      <BlueBot />
    </div>
  );
}

function Peach() {
  return <div className="peach"></div>;
}

function PinkLeft(props) {
  return <div className="pink-left">{props.name}</div>;
}

function PinkRight(props) {
  return <div className="pink-right">{props.name}</div>;
}

function BlueTop() {
  return (
    <div className="blue-top">
      <div className="row">
        <Peach />
        <div className="peach">
          <Red />
        </div>
        <Peach />
      </div>
    </div>
  );
}

function Red() {
  return (
    <div className="red">
      <PinkLeft name="Graciella" />
      <PinkRight name="Pastoral" />
    </div>
  );
}


function Bpink() {
  return <div className="bpink"></div>;
}
function Spink() {
  return <div className="spink"></div>;
}

function MidRow() {
  return (
    <div className="mid-row">
      <Bpink />
      <div className="right-col">
        <Spink />
        <Spink />
      </div>
    </div>
  );
}


function Purple() {
  return <div className="purple"></div>;
}

function Speach(props) {
  return <div className="speach">{props.text}</div>;
}

function BlueBot() {
  return (
    <div className="blue-bot">
      <div className="row1">
        <Purple />
        <Speach text="C-PCIT9" />
        <Speach text="IT3A" />
        <Purple />
      </div>
    </div>
  );
}


export default Main;
