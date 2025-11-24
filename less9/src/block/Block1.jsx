import React, { useState, useEffect } from 'react'
import data from '../foods/alisher.json'
import './block1.css'

function Block1() {
  const [items, setItems] = useState([])
  const [selectedItem, setSelectedItem] = useState(null)

  useEffect(() => {
    setItems(data)
  }, [])

  function handleCardClick(item) {
    setSelectedItem(item)
  }

  function closeModal() {
    setSelectedItem(null)
  }

  return (
    <div className="menu">
      {items.map(el => (
        <div className="card" key={el.id} onClick={() => handleCardClick(el)}>
          <img src={el.avatar} alt={el.title} className="food-img" />
          <h2>{el.title}</h2>
          <p>Цена: {el.price} $</p>
        </div>
      ))}

      {selectedItem && (
        <div className="modal">
          <div className="modal-content">
            <span className="close" onClick={closeModal}>&times;</span>
            <img src={selectedItem.avatar} alt={selectedItem.title} className="modal-img" />
            <h2>{selectedItem.title}</h2>
            <p><strong>Цена:</strong> {selectedItem.price} $</p>
          </div>
        </div>
      )}
    </div>
  )
}

export default Block1
