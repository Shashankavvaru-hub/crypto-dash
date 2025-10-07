const FilterInput = ({filter,onFilterChange}) => {
    return (
      <div className="filter">
        <input
          type="text"
          name="filter"
          value={filter}
          id="filter"
          placeholder="Filter coins by name or logo"
          onChange={(e)=>onFilterChange(e.target.value)}
        />
      </div>
    );
}
 
export default FilterInput;