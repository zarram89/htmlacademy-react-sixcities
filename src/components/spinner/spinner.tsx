const Spinner = ({ message = 'Loading…' }: { message?: string }): JSX.Element => (
  <p className="request-state" role="status">{message}</p>
);

export default Spinner;
