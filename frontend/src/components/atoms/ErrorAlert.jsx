import Notice from './Notice';

const ErrorAlert = ({ children, onClose }) => (
  <Notice severity="error" onClose={onClose}>{children}</Notice>
);

export default ErrorAlert;
