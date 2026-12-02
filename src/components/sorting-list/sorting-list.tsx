import type { SortName } from '../../types/types';

import { Sorting } from '../../const';


type SortingListProps = {
  onChange: (name: SortName) => void;
  activeSorting: SortName;
};

const SortingList = ({
  onChange,
  activeSorting,
}: SortingListProps): JSX.Element => (
  <div className="places__sorting">
    <label className="places__sorting-caption" htmlFor="places-sorting">Sort by</label>
    <select
      id="places-sorting"
      className="places__sorting-select"
      value={activeSorting}
      onChange={(event) => onChange(event.target.value as SortName)}
    >
      {Object.entries(Sorting).map(([name, title]) => <option key={name} value={name}>{title}</option>)}
    </select>
  </div>
);

export default SortingList;
