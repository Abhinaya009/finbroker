import BankPlaceholderPage from './bank/BankPlaceholderPage';

const Unauthorized = () => {
  return (
    <BankPlaceholderPage
      title="Unauthorized"
      description="You do not have access to this page. Please contact your administrator."
    />
  );
};

export default Unauthorized;
