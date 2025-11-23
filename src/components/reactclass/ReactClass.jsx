import React from "react";

/// Start letter upper case, extends React.Component statement creates inheritance.
/// render() method returns HTML.
class Motor extends React.Component {
  render() {
    return <h2>Hi, I am a Motor!</h2>;
  }
}

/// Constructor function - called when the component is initiated.

/// Component properties are stored in the state object.
class MotorWithState extends React.Component {
  constructor() {
    super();
    this.state = { color: "red" };
  }
  render() {
    return <h2>I am a {this.state.color} Motor!</h2>;
  }
}

/// Props are like function arguments and are sent as attributes.
class MotorWithProps extends React.Component {
  render() {
    return <h2>I am a {this.props.color} Motor!</h2>;
  }
}

/// State object with multiple properties
/// To change values in the state, use this.setState()
class MotorDetails extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      brand: "Honda",
      model: "CG125",
      color: "black",
      year: 2022,
    };
  }
  render() {
    return (
      <div>
        <h1>My Motor</h1>
        <p>
          It is a {this.state.color} {this.state.brand}{" "}
          {this.state.model} from {this.state.year}.
        </p>
      </div>
    );
  }
}

/// Mounting Phase Example
class Header extends React.Component {
  constructor(props) {
    super(props);
    this.state = { favoritecolor: "red" };
  }
  render() {
    return <h1>My Favorite Color is {this.state.favoritecolor}</h1>;
  }
}

/// getDerivedStateFromProps() — called right before rendering
class HeaderWithProps extends React.Component {
  constructor(props) {
    super(props);
    this.state = { favoritecolor: "red" };
  }
  static getDerivedStateFromProps(props, state) {
    return { favoritecolor: props.favcol };
  }
  render() {
    return <h1>My Favorite Color is {this.state.favoritecolor}</h1>;
  }
}

/// componentDidMount() — called after the component is rendered
class HeaderMounted extends React.Component {
  constructor(props) {
    super(props);
    this.state = { favoritecolor: "red" };
  }
  componentDidMount() {
    setTimeout(() => {
      this.setState({ favoritecolor: "yellow" });
    }, 1000);
  }
  render() {
    return <h1>My Favorite Color is {this.state.favoritecolor}</h1>;
  }
}

/// Updating Phase Example
class HeaderUpdating extends React.Component {
  constructor(props) {
    super(props);
    this.state = { favoritecolor: "red" };
  }
  static getDerivedStateFromProps(props, state) {
    return { favoritecolor: props.favcol };
  }
  changeColor = () => {
    this.setState({ favoritecolor: "blue" });
  };
  render() {
    return (
      <div>
        <h2>My Favorite Color is {this.state.favoritecolor}</h2>
        <button type="button" onClick={this.changeColor}>
          Change color
        </button>
      </div>
    );
  }
}

/// shouldComponentUpdate() — controls component re-rendering
class HeaderUpdateControl extends React.Component {
  constructor(props) {
    super(props);
    this.state = { favoritecolor: "red" };
  }
  shouldComponentUpdate() {
    return false; // Change to true to allow updates
  }
  changeColor = () => {
    this.setState({ favoritecolor: "blue" });
  };
  render() {
    return (
      <div>
        <h2>My Favorite Color is {this.state.favoritecolor}</h2>
        <button type="button" onClick={this.changeColor}>
          Change color
        </button>
      </div>
    );
  }
}

/// getSnapshotBeforeUpdate() and componentDidUpdate()
class HeaderSnapshot extends React.Component {
  constructor(props) {
    super(props);
    this.state = { favoritecolor: "red" };
  }
  componentDidMount() {
    setTimeout(() => {
      this.setState({ favoritecolor: "yellow" });
    }, 1000);
  }
  getSnapshotBeforeUpdate(prevProps, prevState) {
    console.log("Before update, color was", prevState.favoritecolor);
    return null;
  }
  componentDidUpdate() {
    console.log("Updated color is", this.state.favoritecolor);
  }
  render() {
    return (
      <div>
        <h1>My Favorite Color is {this.state.favoritecolor}</h1>
      </div>
    );
  }
}

/// Main component to display everything
function ReactClass() {
  return (
    <div>
      <Motor />
      <MotorWithState />
      <MotorWithProps color="blue" />
      <MotorDetails />
      <Header />
      <HeaderWithProps favcol="green" />
      <HeaderMounted />
      <HeaderUpdating favcol="orange" />
      <HeaderUpdateControl />
      <HeaderSnapshot />
    </div>
  );
}

export default ReactClass;
