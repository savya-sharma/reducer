import React, { useReducer, useState } from 'react'
import { RxCross2 } from "react-icons/rx";
import { CiEdit } from "react-icons/ci";


const App = () => {
  const initialState = {
    input: "",
    list: [],
    isEdit: false
  }

  const [state, dispatch] = useReducer(reducer, initialState)

  function reducer(state, action) {
    switch (action.type) {
      case 'ADDINPUT':
        return { ...state, input: action.payload }
      case 'ADDTOLIST':
        return {
          ...state,
          isEdit: false,
          list: [...state.list, { id: Date.now(), list: state.input }], input: ""
        }
      case 'LISTTODELETE':
        return {
          ...state,
          list: state.list.filter((item) => item.id !== action.payload)
        }
      //toggle button to edit to add
      case 'LISTTOEDIT':
        const itemToEdit = state.list.find(item => item.id === action.payload)
        return {
          isEdit: true,
          ...state,
          input: itemToEdit ? itemToEdit.list : "",
          list: state.list.filter(item => item.id !== action.payload),
        }
    }
  }

  console.log(initialState.list)

  return (
    <div className='p-4'>
      <form className='flex gap-2' action="" onSubmit={(e) => {
        e.preventDefault()
        dispatch({ type: 'ADDTOLIST' })
      }
      }>
        <input required className='border border-gray-500' value={state.input} onChange={(e) => dispatch({ type: 'ADDINPUT', payload: e.target.value.trim() })} type="text" />
        <button className='bg-black text-white px-4 py-1 rounded' type='submit'>
          {state.isEdit ? "Edit" : "Add"}
        </button>
      </form>

      <div className='pt-4 flex flex-col gap-2'>
        {state.list.map((item) => {
          return <p className='w-[12vw] flex item-center justify-between bg-gray-100' key={item.id}>{item.list}
            <CiEdit className='text-[1.2vw]' onClick={() => dispatch({ type: 'LISTTOEDIT', payload: item.id })} />
            <RxCross2 className='text-[1.2vw]' onClick={() => dispatch({ type: 'LISTTODELETE', payload: item.id })} />
          </p>
        })}
      </div>
    </div >
  )
}

export default App
