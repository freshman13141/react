// import ListGroup from "./assets/components/ListGroup";

import { useState } from "react";
import Alert from "./assets/components/Alert";
import Button from "./assets/components/Button";

// function App() {
//   let items = ["New York", "San Francisco", "Tokyo", "London", "Paris"];

//   const handleSelectedItem = (item: string) => {
//     console.log(item);
//   };

//   return (
//     <div>
//       <ListGroup
//         items={items}
//         heading="Ciyies"
//         onSelectedItem={handleSelectedItem}
//       />
//     </div>
//   );
// }

// function App() {
//   return (
//     <div>
//       <Alert>
//         hello <span>world</span>
//       </Alert>
//     </div>
//   );
// }

function App() {
  const [alertVisible, setAlertVisibility] = useState(false);
  return (
    <div>
      {alertVisible && (
        <Alert
          onClose={() => {
            setAlertVisibility(false);
          }}
        >
          My alert
        </Alert>
      )}
      <Button onClick={() => setAlertVisibility(true)}>My Button</Button>
    </div>
  );
}
export default App;
