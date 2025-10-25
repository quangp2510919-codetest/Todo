import { useState } from 'react';

export default function AddTodo({ onAddTodo }) {
  const [title, setTitle] = useState('');
  return (
    <>
      <input
        placeholder="Nhập công việc mới"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />
      <button id='.add-form' onClick={() => {
        setTitle('');
        onAddTodo(title);
      }}>Thêm</button>
    </>
  )
}