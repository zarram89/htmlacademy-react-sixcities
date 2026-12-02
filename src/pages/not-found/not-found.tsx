import { Link } from 'react-router-dom';
import { AppRoute } from '../../const';
import { isDemoMode } from '../../data-mode';

const NotFound = (): JSX.Element => (
  <main className="request-state">
    {isDemoMode && <p>Demo mode · sample data</p>}
    <h1>Not Found 404</h1>
    <Link to={AppRoute.Root}>Back to places to stay</Link>
  </main>
);

export default NotFound;
