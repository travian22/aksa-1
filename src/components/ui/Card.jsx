export default function Card({ children, className = '', ...props }) {
  return (
    <div
      className={`rounded-lg border bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800
        ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

Card.Header = function CardHeader({ children, className = '' }) {
  return (
    <div
      className={`border-b border-gray-100 dark:border-gray-800 px-4 py-3 sm:px-5 ${className}`}
    >
      {children}
    </div>
  );
};

Card.Body = function CardBody({ children, className = '' }) {
  return <div className={`px-4 py-4 sm:px-5 ${className}`}>{children}</div>;
};
