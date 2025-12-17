import "./styles.css";

import { useState, useEffect } from "react";

const checkBoxData = [
  {
    id: 1,
    name: "Fruits",
    children: [
      {
        id: 2,
        name: "Apple",
        children: [
          {
            id: 3,
            name: "Kashmere Apple",
          },
        ],
      },
      {
        id: 4,
        name: "orange",
        // children: [{}],
      },
    ],
  },
  {
    id: 5,
    name: "Vegetables",
    children: [
      {
        id: 6,
        name: "Veg1",
        children: [
          {
            id: 7,
            name: "veg1_Child",
          },
        ],
      },
      {
        id: 8,
        name: "Veg2",
        // children: [{}],
      },
    ],
  },
];

const CheckBoxes = ({ data, checkData, setCheckData }) => {
  const checkChildNodes = (node, checked, newState) => {
    if (node.children) {
      for (let n of node.children) {
        checkChildNodes(n, checked, newState);
      }
    }

    newState[node.id] = checked;
  };

  const updateParentNodes = (node, newState) => {
    let allChildrenChecked = true;

    if (!node.children || node.children.length === 0) {
      return newState[node.id] || false;
    }

    for (let child of node.children) {
      allChildrenChecked =
        allChildrenChecked && updateParentNodes(child, newState);
    }

    newState[node.id] = allChildrenChecked;

    return allChildrenChecked;
  };

  const handleChange = (e, node) => {
    const checkedValue = e.target.checked;

    // check/uncheck the current node
    // recursively check/uncheck all child nodes

    setCheckData((prev) => {
      const newState = { ...prev };
      checkChildNodes(node, checkedValue, newState);
      checkBoxData.forEach((element) => {
        updateParentNodes(element, newState);
      });

      return newState;
    });
    // recursively check for parent nodes for check
  };

  return (
    <div>
      {data.map((node) => (
        <div key={node.id}>
          <input
            type="checkbox"
            checked={checkData[node.id] || false}
            onChange={(e) => handleChange(e, node)}
          />
          <span>{node.name}</span>
          {node.children && (
            <CheckBoxes
              data={node.children}
              checkData={checkData}
              setCheckData={setCheckData}
            />
          )}
        </div>
      ))}
    </div>
  );
};

export default function App() {
  const [checkData, setCheckData] = useState({});
  console.log(checkData);
  // mannual check -> state update -> tree check -> state update

  // const dfs = (node) => {
  //   let allChildrenChecked = false;

  //   if (node.children) {
  //     for (let child of node.children) {
  //       allChildrenChecked = dfs(child) || allChildrenChecked;
  //     }
  //   }

  //   if (!checkData[node.id] && allChildrenChecked) {
  //     checkData[node.id] = true;
  //   }

  //   return allChildrenChecked && checkData[node.id];
  // };

  // useEffect(() => {
  //   const state = checkData;
  //   for (let node of checkBoxData) {
  //     dfs(node);
  //   }
  //   setCheckData({ ...checkData });
  //   // if all my children are checked I am switched to checked
  //   // if Parent is checked all child should be checked
  //   //
  // }, []);

  return (
    <div className="App">
      <CheckBoxes
        data={checkBoxData}
        checkData={checkData}
        setCheckData={setCheckData}
      />
    </div>
  );
}
