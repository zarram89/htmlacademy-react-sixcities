type RequestErrorProps = {
  message: string;
  onRetry: () => void;
};

const RequestError = ({ message, onRetry }: RequestErrorProps): JSX.Element => (
  <div className="request-state">
    <p role="alert">{message}</p>
    <button className="button form__submit" type="button" onClick={onRetry}>Try again</button>
  </div>
);

export default RequestError;
