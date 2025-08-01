
import { Button, Container, Row, Col } from "reactstrap";

const TableHeader = () => {
    const headerStyle = {
        background: 'teal', // Solid blue color
        paddingBottom: '8rem',
        paddingTop: '5rem',
        paddingTop: 'calc(5rem + 1.5vh)', // Adjust for responsive design
      };
  return (
    <>
     <div className="header" style={headerStyle}></div>
    </>
  );
};

export default TableHeader;
