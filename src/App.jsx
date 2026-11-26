import "./App.css";

function ProductCard(props) {
  return (
    <div className="card">
      <h2>{props.product}</h2>
      <p>Price: ₹{props.price}</p>
    </div>
  );
}

function App() {
  return (
    <div className="container">
      <h1>Product Showcase</h1>

      <ProductCard
        product="Laptop"
        price="50000"
      />

      <ProductCard
        product="Mobile"
        price="20000"
      />

      <ProductCard
        product="Headphones"
        price="3000"
      />
    </div>
  );
}

export default App;
