//functional example and adding Events
function clickbutton() {
  alert("Hello World");
}
  
const myelement = (
  <div>
    <h1>My First React App</h1>
    <button type="button" onClick={clickbutton}>Click the button me!</button>
  </div>
);
  
  ReactDOM.render(myelement, document.getElementById('root'));
