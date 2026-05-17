import { useState } from 'react';
import './App.css';

// Import models
import type { IStationary } from './models/IStationary';
import { BaseStationary } from './models/BaseStationary';
import { ExerciseBooks } from './models/ExerciseBooks';
import { Pens } from './models/Pens';
import { Pencils } from './models/Pencils';
import { Sharpener } from './models/Sharpener';
import { GlueSticks } from './models/GlueSticks';

// Item definition interface
interface ItemDef {
  id: string;
  name: string;
  price: number;
  Class: any;
}

const ITEMS: ItemDef[] = [
  { id: 'exerciseBooks', name: 'Exercise Book', price: 30, Class: ExerciseBooks },
  { id: 'pens', name: 'Pens', price: 12, Class: Pens },
  { id: 'pencils', name: 'Pencils', price: 10, Class: Pencils },
  { id: 'sharpener', name: 'Sharpener', price: 18, Class: Sharpener },
  { id: 'glueSticks', name: 'Glue Sticks', price: 25, Class: GlueSticks },
];

function App() {
  const [selections, setSelections] = useState<Record<string, boolean>>({
    exerciseBooks: false,
    pens: false,
    pencils: false,
    sharpener: false,
    glueSticks: false,
  });

  const [quantities, setQuantities] = useState<Record<string, number>>({
    exerciseBooks: 0,
    pens: 0,
    pencils: 0,
    sharpener: 0,
    glueSticks: 0,
  });

  const [showTotal, setShowTotal] = useState(false);

  // Decorator pattern implementation
  const calculateTotal = () => {
    let cart: IStationary = new BaseStationary();

    ITEMS.forEach((item) => {
      if (selections[item.id]) {
        cart = new item.Class(cart, quantities[item.id]);
      }
    });

    return cart.calculateCost();
  };

  const handleSelectionChange = (id: string) => {
    setSelections((prev) => ({ ...prev, [id]: !prev[id] }));
    setShowTotal(false);
  };

  const handleQuantityChange = (id: string, qty: number) => {
    setQuantities((prev) => ({ ...prev, [id]: qty }));
    setShowTotal(false);
  };

  return (
    <div className="app-container">
      <h2>Shopping Cart Example</h2>
      
      <button onClick={() => setShowTotal(true)}>Display Total Cost</button>
      
      <div className="items-list">
        {ITEMS.map((item) => (
          <div key={item.id} className="item-row">
            <input
              type="checkbox"
              checked={selections[item.id]}
              onChange={() => handleSelectionChange(item.id)}
            />
            {' '}{item.name}{' '}
            <select
              value={quantities[item.id]}
              onChange={(e) => handleQuantityChange(item.id, parseInt(e.target.value))}
            >
              {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                <option key={num} value={num}>
                  {num}
                </option>
              ))}
            </select>
          </div>
        ))}
      </div>

      <hr />

      {showTotal && (
        <div className="result-area">
          <h2>Selected Items:</h2>
          <div className="selected-list">
            {ITEMS.filter(item => selections[item.id]).map(item => (
              <div key={item.id}>
                {item.name} - Quantity: {quantities[item.id]}
              </div>
            ))}
          </div>
          <div className="total-cost-text">Total Cost is : ${calculateTotal()}</div>
        </div>
      )}
    </div>
  );
}

export default App;
