import { useImmer } from 'use-immer'
import { useState } from 'react' // Imported useState to handle the temporary input fields

//#Items in the shopping list, each with an id, name, and quantity.
export default function ShoppingListWithImmer() {
  // Items in the shopping list, each with an id, name, quantity, and nested details
  const [items, updateItems] = useImmer([
    { id: 1, name: 'Milk', quantity: 2, details: { notes: 'Whole milk' } },
    { id: 2, name: 'Bread', quantity: 1, details: { notes: 'Sourdough' } },
    { id: 3, name: 'Eggs', quantity: 12, details: { notes: 'Large, free-range' } },
  ])

  // Local state just to capture what the user types into the "Add New Item" fields
  const [newItemName, setNewItemName] = useState('')
  const [newItemQuantity, setNewItemQuantity] = useState(1)

  /* Handle quantity change for an item by updating the state using Immer's draft

  The portion of this code that using Immer is the updateItems function, (draft => { ... })
    this takes a callback that receives a draft of the current state.

    Inside the callback, we find the item with the specified id and update its quantity directly on the draft.
    Immer will then produce a new state based on the changes made to the draft,

    This allows us to write mutable code while maintaining immutability under the hood.

    The alernative method would be to use the spread operator (...items)
    to create a new array and then update the specific item, which can be more verbose and less efficient.) */

  // 1. handleQuantityChange: Updates quantity via Immer draft
  function handleQuantityChange(id, newQuantity) {
    updateItems(draft => {
      const item = draft.find(item => item.id === id)
      if (item) {
        item.quantity = Number(newQuantity) || 0 // Ensures it's a number
      }
    })
  }

  // 2. addItem: Pushes a brand new item object onto the draft array
  function addItem(e) {
    e.preventDefault() // Prevents the page from reloading on form submit
    if (!newItemName.trim()) return // Don't add blank items

    updateItems(draft => {
      draft.push({
        id: Date.now(), // Quick way to generate a unique ID
        name: newItemName,
        quantity: newItemQuantity,
        details: { notes: 'Added via form' } // Default nested details object
      })
    })

    // Reset the input fields
    setNewItemName('')
    setNewItemQuantity(1)
  }

  // 3. updateItem: Direct modification of nested properties (e.g., details.notes)
  function updateItemNotes(id, newNotes) {
    updateItems(draft => {
      const item = draft.find(item => item.id === id)
      if (item) {
        item.details.notes = newNotes // Directly mutating the nested property!
      }
    })
  }

  // 4. removeItem: Locates the item index and splices it out of the array
  function removeItem(id) {
    updateItems(draft => {
      const index = draft.findIndex(item => item.id === id)
      if (index !== -1) {
        draft.splice(index, 1) // Standard JavaScript mutable array removal
      }
    })
  }

  return (
    //items.map(item => ( ... )) is used to iterate over the items array and render a list item for each shopping item. 
    //Each list item displays the name of the item and an input field for changing its quantity.
    //This is necessary to allow users to see the current items in their shopping list and update the quantities as needed.
    <div style={{ padding: '20px', maxWidth: '500px' }}>
      <h1>Shopping List with Immer</h1>

      {/* FORM TO ADD NEW ITEMS */}
      <form onSubmit={addItem} style={{ marginBottom: '20px' }}>
        <h3>Add New Item</h3>
        <input
          type="text"
          placeholder="Item name (e.g., Apples)"
          value={newItemName}
          onChange={e => setNewItemName(e.target.value)}
          style={{ marginRight: '10px' }}
        />
        <input
          type="number"
          min="1"
          value={newItemQuantity}
          onChange={e => setNewItemQuantity(parseInt(e.target.value) || 1)}
          style={{ width: '50px', marginRight: '10px' }}
        />
        <button type="submit">Add Item</button>
      </form>

      <hr />

      {/* THE SHOPPING LIST DISPLAY */}
      <ul style={{ listStyleType: 'none', paddingLeft: 0 }}>
        {items.map(item => (
          <li key={item.id} style={{ marginBottom: '15px', padding: '10px', border: '1px solid #ddd', borderRadius: '5px' }}>
            <strong>{item.name}</strong>
            
            <div style={{ marginTop: '5px' }}>
              <label>Qty: </label>
              <input
                type="number"
                min="0"
                value={item.quantity}
                onChange={e => handleQuantityChange(item.id, parseInt(e.target.value))}
                style={{ width: '50px', marginRight: '15px' }}
              />

              <label>Notes: </label>
              <input
                type="text"
                value={item.details.notes}
                onChange={e => updateItemNotes(item.id, e.target.value)}
                style={{ width: '150px', marginRight: '15px' }}
              />

              <button 
                onClick={() => removeItem(item.id)}
                style={{ backgroundColor: '#ff4d4d', color: 'white', border: 'none', cursor: 'pointer', padding: '3px 8px' }}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}