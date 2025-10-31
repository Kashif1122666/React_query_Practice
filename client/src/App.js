import { useQuery } from '@tanstack/react-query';
import './App.css';
import Form from './components/Form';
import { useEffect, useState } from 'react';
import { ReactQueryDevtoolsPanel } from '@tanstack/react-query-devtools'

function App() {
   const [isOpen, setIsOpen] = useState(false)
  const { data, isLoading, error } = useQuery({
  queryKey: ['todo'],
  queryFn: async () => (await fetch('http://localhost:8000/todo')).json(),
});

  useEffect(() => {
    if (data) {
      console.log('Fetched todos:', data);
    }
    if (error) {
      console.error('Error fetching todos:', error);
    }
  }, [data, error]);
  return (
    <div className="App">
      <Form/>
      {data && data.data.map((todo)=><p key={todo.id}>{todo.title}</p>)}
       <button
        onClick={() => setIsOpen(!isOpen)}
      >{`${isOpen ? 'Close' : 'Open'} the devtools panel`}</button>
      {isOpen && <ReactQueryDevtoolsPanel onClose={() => setIsOpen(false)} />}
    </div>
  );
}

export default App;
