import { useState, useTransition } from "react";

function App() {
  const [search, setSearch] = useState("");
  const [filterSearc, setFilterSearc] = useState("");

  const [isPending, startTransition] = useTransition();

  const handleSearch = (e) => {
    const value = e.target.value;

    // Urgent update
    setSearch(value);

 
  };

  const handleSearc = (e) => {
    const valuee = e.target.value;
    // Non-urgent update

    startTransition(() => {
  
      setFilterSearc(valuee);
    });
  };

  return (

    <>
     <div>
      <input
        type="text"
        value={search}
        onChange={handleSearch}
        placeholder="Search simple..."
      />
      <br /><br />

 <input
        type="text"
        value={filterSearc}
        onChange={handleSearc}
        placeholder="Search by usetransition..."
      />
      {isPending && <p>Updating results...</p>}
<h2>Search: {search}</h2>
      <h2>FilterSearch: {filterSearc}</h2>
    </div>
    
    </>
   
  );
}

export default App;