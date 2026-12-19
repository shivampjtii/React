let h1 = document.createElement("h1");
let main = document.getElementById("hi");
let rh1 = React.createElement("h1", { class: "box" }, "Hey what is your name");
let root = ReactDOM.createRoot(main);
root.render(rh1);