import './FilterTabs.css'

const TABS = ['All', 'Active', 'Inactive']

function FilterTabs({ activeFilter, counts, onFilterChange }) {
  return (
    <div className="filter-tabs">
      {TABS.map((tab) => (
        <button
          key={tab}
          className={`filter-tabs__tab ${activeFilter === tab ? 'filter-tabs__tab--active' : ''}`}
          onClick={() => onFilterChange(tab)}
        >
          {tab}
          <span className="filter-tabs__count">{counts[tab]}</span>
        </button>
      ))}
    </div>
  )
}

export default FilterTabs
