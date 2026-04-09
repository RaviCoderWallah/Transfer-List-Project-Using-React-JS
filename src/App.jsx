import { useState } from "react";

function App() {
  const allList = ["MongoDB", "Python", "JavaScript", "Java", "TypeScript", "Rust"];

  const [leftBoxList, setLeftBoxList] = useState(allList);
  const [rightBoxList, setRightBoxList] = useState([]);
  const [checkedItemList, setCheckedItemList] = useState({});

  // Deriving selection state
  const selectedCheckedItems = Object.keys(checkedItemList).filter((key) => checkedItemList[key]);

  const handleCheckedBoxList = (event) => {
    const { id, checked } = event.target;
    setCheckedItemList((prev) => ({
      ...prev,
      [id]: checked,
    }));
  };

  // Move ALL functions
  const moveAllLeftToRight = () => {
    setRightBoxList([...allList]);
    setLeftBoxList([]);
    setCheckedItemList({});
  };

  const moveAllRightToLeft = () => {
    setLeftBoxList([...allList]);
    setRightBoxList([]);
    setCheckedItemList({});
  };

  // Move CHECKED functions
  const moveItemLeftToRight = () => {
    // Filter only items that are actually in the left box
    const itemsToMove = selectedCheckedItems.filter(item => leftBoxList.includes(item));
    
    setRightBoxList((prev) => [...prev, ...itemsToMove]);
    setLeftBoxList((prev) => prev.filter((item) => !itemsToMove.includes(item)));
    setCheckedItemList({});
  };

  const moveItemRightToLeft = () => {
    // Filter only items that are actually in the right box
    const itemsToMove = selectedCheckedItems.filter(item => rightBoxList.includes(item));

    setLeftBoxList((prev) => [...prev, ...itemsToMove]);
    setRightBoxList((prev) => prev.filter((item) => !itemsToMove.includes(item)));
    setCheckedItemList({});
  };

  // Logic for button disabled states
  const isLeftChecked = selectedCheckedItems.some(item => leftBoxList.includes(item));
  const isRightChecked = selectedCheckedItems.some(item => rightBoxList.includes(item));

  return (
    <section className="max-w-4xl my-8 mx-auto">
      <h1 className="text-3xl font-semibold text-center">Transfer List</h1>
      <div className="flex items-center gap-8 my-10 justify-center">
        
        {/* Left List */}
        <div className="outline-1 w-60 h-60 flex justify-left p-4 rounded-sm border border-gray-200 overflow-y-auto">
          <div className="flex flex-col gap-2">
            {leftBoxList.map((item) => (
              <div className="flex gap-2 items-center" key={item}>
                <input
                  type="checkbox"
                  id={item}
                  checked={!!checkedItemList[item]}
                  onChange={handleCheckedBoxList}
                />
                <label htmlFor={item} className="text-lg">{item}</label>
              </div>
            ))}
          </div>
        </div>

        {/* Control Buttons */}
        <div className="flex flex-col gap-4">
          {/* Move All Left to Right */}
          <button
            disabled={leftBoxList.length === 0}
            className={`outline-1 bg-gray-100 font-semibold px-4 pb-1 rounded-sm disabled:opacity-50 disabled:cursor-not-allowed`}
            onClick={moveAllLeftToRight}
          >
            &gt;&gt;
          </button>

          {/* Move Selected Left to Right */}
          <button
            disabled={!isLeftChecked}
            className={`outline-1 bg-gray-100 font-semibold px-4 pb-1 rounded-sm disabled:opacity-50 disabled:cursor-not-allowed`}
            onClick={moveItemLeftToRight}
          >
            &gt;
          </button>

          {/* Move Selected Right to Left */}
          <button
            disabled={!isRightChecked}
            className={`outline-1 bg-gray-100 font-semibold px-4 pb-1 rounded-sm disabled:opacity-50 disabled:cursor-not-allowed`}
            onClick={moveItemRightToLeft}
          >
            &lt;
          </button>

          {/* Move All Right to Left */}
          <button
            disabled={rightBoxList.length === 0}
            className={`outline-1 bg-gray-100 font-semibold px-4 pb-1 rounded-sm disabled:opacity-50 disabled:cursor-not-allowed`}
            onClick={moveAllRightToLeft}
          >
            &lt;&lt;
          </button>
        </div>

        {/* Right List */}
        <div className="outline-1 w-60 h-60 flex justify-left p-4 rounded-sm border border-gray-200 overflow-y-auto">
          <div className="flex flex-col gap-2">
            {rightBoxList.map((item) => (
              <div className="flex gap-2 items-center" key={item}>
                <input
                  type="checkbox"
                  id={item}
                  checked={!!checkedItemList[item]}
                  onChange={handleCheckedBoxList}
                />
                <label htmlFor={item} className="text-lg">{item}</label>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default App;