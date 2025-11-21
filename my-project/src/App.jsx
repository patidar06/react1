import React from 'react';
import Card from './componet/card';

function App() {


  return (
    <>
      <h1 className='text-4xl bg-green-400 p-2 font-bold mb-2 text-black-600'>
        Tailwind ✅ Successfully Running!
      </h1>
      <Card username="Amit Patidar" />
      <Card username="Govind Patidar" />
    </>
  )
}

export default App
