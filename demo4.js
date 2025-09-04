//Component example with Event handlers
class Football extends React.Component {
  shoot = (a) => {
    alert(a);
  };
  render() {
    return (
      <button
        type="button"
        onClick={() => this.shoot("Goal!")}
      >
        Take the shot!
      </button>
    );
  }
}

ReactDOM.render(<Football />, document.getElementById('root'));
