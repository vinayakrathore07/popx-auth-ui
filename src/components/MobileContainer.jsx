const MobileContainer = ({ children }) => {
  return (
    <div style={styles.wrapper}>
      <div style={styles.mobile}>
        {children}
      </div>
    </div>
  );
};

const styles = {
  wrapper: {
    height: "100vh",
    display: "flex",
    alignItems: "center",      
    justifyContent: "center",  
    background: "#f3f4f6",
    overflow: "hidden",        
  },
  mobile: {
    width: "375px",
    height: "667px",           
    background: "#ffffff",
    borderRadius: "16px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
    padding: "24px",
    boxSizing: "border-box",
    overflow: "hidden",        
  },
};

export default MobileContainer;
