const MobileContainer = ({ children }) => {
  return (
    <div className="app-wrapper">
      <div className="mobile-card">
        {children}
      </div>
    </div>
  );
};

export default MobileContainer;
