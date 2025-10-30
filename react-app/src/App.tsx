import ListGroup from "./assets/components/ListGroup";

function App() {
  let items = ["New York", "San Francisco", "Tokyo", "London", "Paris"];

  const handleSelectedItem = (item: string) => {
    console.log(item);
  };

  return (
    <div>
      <ListGroup
        items={items}
        heading="Ciyies"
        onSelectedItem={handleSelectedItem}
      />
    </div>
  );
}

export default App;
